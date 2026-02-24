import { useState, useRef, type ChangeEvent } from 'react';
import { GoogleGenAI } from "@google/genai";
import { motion } from "motion/react";
import { JobData, INITIAL_DATA } from './types';
import Form from './components/Form';
import ContainerPreview from './components/ContainerPreview';
import Navbar from './components/Navbar';
import Layout from './components/Layout';

export default function App() {
  const [jobData, setJobData] = useState<JobData>(INITIAL_DATA);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [rightLogoUrl, setRightLogoUrl] = useState<string>("");
  const [showPreview, setShowPreview] = useState(false); // Mobile preview state
  const fileInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const contentImageInputRef = useRef<HTMLInputElement>(null);

  // Gemini Analysis
  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsAnalyzing(true);
    try {
      // Convert to base64
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const base64Data = reader.result?.toString().split(',')[1];
        if (!base64Data) return;

        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

        const prompt = `
          Analyze this job posting image and extract the following details into a JSON object:
          - companyName (string, name of the company hiring)
          - jobTitle (string)
          - location (string, city or region)
          - qualifications (array of strings, list of requirements/qualifications)
          - terms (array of strings, list of terms & conditions or benefits if mixed)
          - qrLink (string, url if found, otherwise empty)
          - salary (string, estimated salary amount if found)
          - paymentMethod (string, e.g. Bulan, Proyek, Hari, etc. if found)
          - description (string, a brief summary or description of the job role if available)
          - footer (object with website, email, phone, address fields)
          
          If a field is not found, use an empty string or empty array.
          Return ONLY the JSON.
        `;

        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash-latest",
          contents: {
            parts: [
              { text: prompt },
              { inlineData: { mimeType: file.type, data: base64Data } }
            ]
          }
        });

        const text = response.text;
        if (!text) throw new Error("No response from AI");
        
        // Clean up markdown code blocks if present
        const jsonStr = text.replace(/```json\n?|\n?```/g, '').trim();
        const extractedData = JSON.parse(jsonStr);

        setJobData(prev => ({
          ...prev,
          ...extractedData,
          // Merge arrays if they are empty in extracted data to avoid breaking UI
          qualifications: extractedData.qualifications?.length ? extractedData.qualifications : prev.qualifications,
          terms: extractedData.terms?.length ? extractedData.terms : prev.terms,
          footer: { ...prev.footer, ...extractedData.footer }
        }));
      };
    } catch (error) {
      console.error("Error analyzing image:", error);
      alert("Failed to analyze image. Please try again.");
    } finally {
      setIsAnalyzing(false);
      // Reset input
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setJobData(prev => ({ ...prev, logoUrl: e.target?.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleContentImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setJobData(prev => ({ ...prev, contentImageUrl: e.target?.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const updateField = (field: keyof JobData, value: any) => {
    setJobData(prev => ({ ...prev, [field]: value }));
  };

  const updateApplyMethod = (field: keyof JobData['applyMethod'], value: string) => {
    setJobData(prev => {
      let newQrLink = prev.qrLink;
      
      // Auto-generate QR Link when type changes
      if (field === 'type') {
        const emailContact = prev.contacts.find(c => c.type === 'email')?.value;
        const phoneContact = prev.contacts.find(c => c.type === 'phone')?.value;
        
        if (value === 'email' && emailContact) {
           const subject = encodeURIComponent(`Lamaran ${prev.jobTitle}`);
           const body = encodeURIComponent(`Halo, saya tertarik dengan lowongan ${prev.jobTitle}`);
           newQrLink = `googlegmail:///co?to=${emailContact}&subject=${subject}&body=${body}`;
        } else if (value === 'whatsapp' && phoneContact) {
           // Basic formatting for WhatsApp
           let cleanPhone = phoneContact.replace(/\D/g, '');
           if (cleanPhone.startsWith('0')) cleanPhone = '62' + cleanPhone.substring(1);
           const text = encodeURIComponent(`Halo, saya tertarik dengan lowongan ${prev.jobTitle}`);
           newQrLink = `https://wa.me/${cleanPhone}?text=${text}`;
        } else if (value === 'walkin') {
           newQrLink = ''; // Empty for user to fill
        }
      }

      return { 
        ...prev, 
        applyMethod: { ...prev.applyMethod, [field]: value },
        qrLink: field === 'type' ? newQrLink : prev.qrLink
      };
    });
  };

  const addContact = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    setJobData(prev => ({
      ...prev,
      contacts: [...prev.contacts, { id: newId, type: 'website', value: '' }]
    }));
  };

  const updateContact = (id: string, field: 'type' | 'value', value: string) => {
    setJobData(prev => ({
      ...prev,
      contacts: prev.contacts.map(c => c.id === id ? { ...c, [field]: value } : c)
    }));
  };

  const updateFixedContact = (type: string, value: string) => {
    setJobData(prev => {
      const newContacts = [...prev.contacts];
      const index = newContacts.findIndex(c => c.type === type);
      
      if (value.trim() === '') {
        // Remove if empty
        if (index !== -1) {
          newContacts.splice(index, 1);
        }
      } else {
        // Update or Add
        if (index !== -1) {
          newContacts[index] = { ...newContacts[index], value };
        } else {
          newContacts.push({
            id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
            type: type as any,
            value
          });
        }
      }
      return { ...prev, contacts: newContacts };
    });
  };

  const removeContact = (id: string) => {
    setJobData(prev => ({
      ...prev,
      contacts: prev.contacts.filter(c => c.id !== id)
    }));
  };

  const updateArrayField = (field: 'qualifications' | 'terms' | 'benefits', index: number, value: string) => {
    const newArray = [...jobData[field]];
    newArray[index] = value;
    setJobData(prev => ({ ...prev, [field]: newArray }));
  };

  const addArrayItem = (field: 'qualifications' | 'terms' | 'benefits') => {
    const limits = {
      qualifications: 6,
      terms: 5,
      benefits: 6
    };
    if (jobData[field].length < limits[field]) {
      setJobData(prev => ({ ...prev, [field]: [...prev[field], ""] }));
    }
  };

  const removeArrayItem = (field: 'qualifications' | 'terms' | 'benefits', index: number) => {
    setJobData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  return (
    <Layout>
      {/* Navbar */}
      <Navbar 
        onTogglePreview={() => setShowPreview(!showPreview)}
        showPreview={showPreview}
      />

      {/* Main Content - Split View */}
      <div className="flex-1 flex overflow-hidden relative w-full">
        <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-8 px-4 sm:px-6 lg:px-8 h-full">
          
          {/* Left Column: Editor (Scrollable) */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className={`lg:w-5/12 h-full overflow-y-auto overflow-x-hidden custom-scrollbar py-6 pr-2 w-full ${showPreview ? 'hidden lg:block' : 'block'}`}
          >
            <Form 
              jobData={jobData}
              updateField={updateField}
              updateApplyMethod={updateApplyMethod}
              addContact={addContact}
              updateContact={updateContact}
              updateFixedContact={updateFixedContact}
              removeContact={removeContact}
              updateArrayField={updateArrayField}
              addArrayItem={addArrayItem}
              removeArrayItem={removeArrayItem}
              handleLogoUpload={handleLogoUpload}
              handleContentImageUpload={handleContentImageUpload}
              logoInputRef={logoInputRef}
              contentImageInputRef={contentImageInputRef}
            />
          </motion.div>

          {/* Right Column: Preview (Fixed with internal scaling) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className={`lg:w-7/12 h-full bg-transparent overflow-hidden ${showPreview ? 'block fixed inset-0 z-40 lg:static' : 'hidden lg:block'}`}
          >
             {/* Mobile Close Preview Button (Optional but good UX, though Eye toggle works) */}
             {showPreview && (
               <div className="lg:hidden absolute top-4 right-4 z-50">
                 {/* We rely on Navbar Eye icon to toggle back, but we could add a close button here if needed. 
                     For now, the Navbar is sticky/visible so the Eye icon remains accessible. 
                     Wait, if this div is fixed inset-0 z-40, it might cover the navbar if navbar is z-50.
                     Navbar is z-50, so it should be fine.
                 */}
               </div>
             )}
             
            <ContainerPreview jobData={jobData} rightLogoUrl={rightLogoUrl} />
          </motion.div>
          
        </div>
      </div>
    </Layout>
  );
}
