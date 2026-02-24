import { ChangeEvent, RefObject } from 'react';
import { Upload, Image as ImageIcon, Briefcase, CheckCircle2, QrCode, MapPin, Gift, Plus, Trash2, Globe, Mail, Phone, MessageCircle, User, Sparkles, Loader2 } from 'lucide-react';
import { motion } from "motion/react";
import { JobData, ContactType, ApplyMethodType } from '../types';

interface FormProps {
  jobData: JobData;
  updateField: (field: keyof JobData, value: any) => void;
  updateApplyMethod: (field: 'type' | 'value', value: string) => void;
  addContact: () => void;
  updateContact: (id: string, field: 'type' | 'value', value: string) => void;
  updateFixedContact: (type: string, value: string) => void;
  removeContact: (id: string) => void;
  updateArrayField: (field: 'qualifications' | 'terms' | 'benefits', index: number, value: string) => void;
  addArrayItem: (field: 'qualifications' | 'terms' | 'benefits') => void;
  removeArrayItem: (field: 'qualifications' | 'terms' | 'benefits', index: number) => void;
  handleLogoUpload: (e: ChangeEvent<HTMLInputElement>) => void;
  handleContentImageUpload: (e: ChangeEvent<HTMLInputElement>) => void;
  logoInputRef: RefObject<HTMLInputElement | null>;
  contentImageInputRef: RefObject<HTMLInputElement | null>;
}

export default function Form({
  jobData,
  updateField,
  updateApplyMethod,
  addContact,
  updateContact,
  updateFixedContact,
  removeContact,
  updateArrayField,
  addArrayItem,
  removeArrayItem,
  handleLogoUpload,
  handleContentImageUpload,
  logoInputRef,
  contentImageInputRef
}: FormProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 w-full max-w-full overflow-x-hidden pb-20 lg:pb-0"
    >
      
      {/* Branding Section */}
      <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 sm:p-6">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <ImageIcon className="w-5 h-5 text-slate-500" />
          Branding & Judul
        </h2>
        <div className="space-y-4">
          {/* Company Name */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nama Perusahaan</label>
            <input 
              type="text" 
              value={jobData.companyName}
              onChange={(e) => updateField('companyName', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-bold"
              placeholder="Nama Perusahaan"
            />
          </div>

          {/* Logo & Content Image Side-by-Side */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Logo Input */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Logo</label>
              <div 
                className="h-32 rounded-lg border-2 border-dashed border-slate-300 flex flex-col items-center justify-center overflow-hidden bg-slate-50 cursor-pointer hover:border-blue-500 transition-colors relative"
                onClick={() => logoInputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const file = e.dataTransfer.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (e) => updateField('logoUrl', e.target?.result as string);
                    reader.readAsDataURL(file);
                  }
                }}
              >
                {jobData.logoUrl ? (
                  <img src={jobData.logoUrl} alt="Logo" className="w-full h-full object-contain p-2" />
                ) : (
                  <>
                    <Upload className="w-6 h-6 text-slate-400 mb-1" />
                    <span className="text-[10px] text-slate-400">Geser & Lepas</span>
                  </>
                )}
              </div>
              <input type="file" ref={logoInputRef} className="hidden" accept="image/*" onChange={handleLogoUpload} />
            </div>

            {/* Content Image Input */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Gambar Latar</label>
              <div 
                className="h-32 rounded-lg border-2 border-dashed border-slate-300 flex flex-col items-center justify-center overflow-hidden bg-slate-50 cursor-pointer hover:border-blue-500 transition-colors relative"
                onClick={() => contentImageInputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const file = e.dataTransfer.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (e) => updateField('contentImageUrl', e.target?.result as string);
                    reader.readAsDataURL(file);
                  }
                }}
              >
                {jobData.contentImageUrl ? (
                  <img src={jobData.contentImageUrl} alt="Content" className="w-full h-full object-cover" />
                ) : (
                  <>
                    <ImageIcon className="w-6 h-6 text-slate-400 mb-1" />
                    <span className="text-[10px] text-slate-400">Geser & Lepas</span>
                  </>
                )}
              </div>
              <input type="file" ref={contentImageInputRef} className="hidden" accept="image/*" onChange={handleContentImageUpload} />
            </div>
          </div>

          {/* Theme Color & Hex Code */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Warna Tema</label>
            <div className="flex items-center gap-3">
              <div className="h-10 w-20 flex-shrink-0 overflow-hidden rounded-lg border border-slate-300">
                <input 
                  type="color" 
                  value={jobData.themeColor}
                  onChange={(e) => updateField('themeColor', e.target.value)}
                  className="w-full h-full cursor-pointer border-0 p-0 scale-150 origin-center"
                />
              </div>
              <div className="flex-1 relative">
                <span className="absolute left-3 top-2.5 text-slate-400 text-sm">#</span>
                <input 
                  type="text" 
                  value={jobData.themeColor.replace('#', '')}
                  onChange={(e) => updateField('themeColor', `#${e.target.value}`)}
                  className="w-full pl-7 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none uppercase font-mono text-sm"
                  maxLength={6}
                />
              </div>
            </div>
          </div>
            
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <input 
                type="checkbox" 
                id="isLogoWrapped"
                checked={jobData.isLogoWrapped}
                onChange={(e) => updateField('isLogoWrapped', e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
              />
              <label htmlFor="isLogoWrapped" className="text-sm text-slate-700 font-medium select-none">
                Bungkus Logo dengan Card (Background Putih)
              </label>
            </div>

            {jobData.isLogoWrapped && (
              <div className="pl-6">
                <label className="block text-xs font-medium text-slate-500 mb-1">
                  Radius Lengkung Card: {jobData.logoRadius}px
                </label>
                <input 
                  type="range" 
                  min="0" 
                  max="24" 
                  value={jobData.logoRadius}
                  onChange={(e) => updateField('logoRadius', parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Provider Contact Section (Moved Up) */}
      <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <MapPin className="w-5 h-5 text-slate-500" />
            Kontak & Lokasi
          </h2>
        </div>
        
        <div className="space-y-4">
          {/* Location Input (Moved Here) */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1 uppercase tracking-wide">Lokasi Penempatan</label>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-slate-500" />
              </div>
              <input 
                type="text" 
                value={jobData.location}
                onChange={(e) => updateField('location', e.target.value)}
                className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                placeholder="Jakarta Pusat"
              />
            </div>
          </div>

          {/* Website Input */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1 uppercase tracking-wide">Website</label>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                <Globe className="w-4 h-4 text-slate-500" />
              </div>
              <input 
                type="text" 
                value={jobData.contacts.find(c => c.type === 'website')?.value || ''}
                onChange={(e) => updateFixedContact('website', e.target.value)}
                className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                placeholder="www.website.com"
              />
            </div>
          </div>

          {/* Email Input */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1 uppercase tracking-wide">Email</label>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4 text-slate-500" />
              </div>
              <input 
                type="text" 
                value={jobData.contacts.find(c => c.type === 'email')?.value || ''}
                onChange={(e) => updateFixedContact('email', e.target.value)}
                className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                placeholder="email@company.com"
              />
            </div>
          </div>

          {/* Phone Input */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1 uppercase tracking-wide">Phone / WhatsApp</label>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 text-slate-500" />
              </div>
              <input 
                type="text" 
                value={jobData.contacts.find(c => c.type === 'phone')?.value || ''}
                onChange={(e) => updateFixedContact('phone', e.target.value)}
                className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                placeholder="0812-3456-7890"
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Job Details */}
      <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-slate-500" />
          Posisi Pekerjaan
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Judul Posisi</label>
            <input 
              type="text" 
              value={jobData.jobTitle}
              onChange={(e) => updateField('jobTitle', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-bold"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Deskripsi Pekerjaan</label>
            <textarea 
              value={jobData.description}
              onChange={(e) => updateField('description', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm min-h-[100px]"
              placeholder="Deskripsi pekerjaan..."
            />
          </div>
          
          {/* Show Salary Toggle */}
          <div className="flex items-center gap-2 mb-2">
             <input 
               type="checkbox" 
               id="showSalary"
               checked={jobData.showSalary}
               onChange={(e) => updateField('showSalary', e.target.checked)}
               className="w-3.5 h-3.5 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
             />
             <label htmlFor="showSalary" className="text-sm text-slate-700 font-medium select-none">
               Tampilkan Gaji
             </label>
          </div>

          {jobData.showSalary && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Est. Gaji (Rp)</label>
                <input 
                  type="text" 
                  value={jobData.salary}
                  onChange={(e) => updateField('salary', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="4,500,000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Metode Bayar</label>
                <input 
                  type="text" 
                  value={jobData.paymentMethod}
                  onChange={(e) => updateField('paymentMethod', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Bulan / Proyek"
                />
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Qualifications */}
      <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-slate-500" />
            Kualifikasi
          </h2>
          {jobData.qualifications.length < 6 && (
            <button onClick={() => addArrayItem('qualifications')} className="text-sm text-blue-600 font-medium flex items-center gap-1 hover:text-blue-700">
              <Plus className="w-4 h-4" /> Tambah
            </button>
          )}
        </div>
        <div className="space-y-2">
          {jobData.qualifications.map((req, index) => (
            <div key={index} className="flex gap-2">
              <input 
                type="text" 
                value={req}
                onChange={(e) => updateArrayField('qualifications', index, e.target.value)}
                className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                placeholder={`Kualifikasi ${index + 1}`}
              />
              <button onClick={() => removeArrayItem('qualifications', index)} className="text-slate-400 hover:text-red-500">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Terms */}
      <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-slate-500" />
            Syarat & Ketentuan
          </h2>
          {jobData.terms.length < 5 && (
            <button onClick={() => addArrayItem('terms')} className="text-sm text-blue-600 font-medium flex items-center gap-1 hover:text-blue-700">
              <Plus className="w-4 h-4" /> Tambah
            </button>
          )}
        </div>
        <div className="space-y-2">
          {jobData.terms.map((term, index) => (
            <div key={index} className="flex gap-2">
              <input 
                type="text" 
                value={term}
                onChange={(e) => updateArrayField('terms', index, e.target.value)}
                className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                placeholder={`Syarat ${index + 1}`}
              />
              <button onClick={() => removeArrayItem('terms', index)} className="text-slate-400 hover:text-red-500">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Benefits */}
      <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Gift className="w-5 h-5 text-slate-500" />
            Fasilitas & Benefit
          </h2>
          {jobData.benefits.length < 6 && (
            <button onClick={() => addArrayItem('benefits')} className="text-sm text-blue-600 font-medium flex items-center gap-1 hover:text-blue-700">
              <Plus className="w-4 h-4" /> Tambah
            </button>
          )}
        </div>
        <div className="space-y-2">
          {jobData.benefits.map((benefit, index) => (
            <div key={index} className="flex gap-2">
              <input 
                type="text" 
                value={benefit}
                onChange={(e) => updateArrayField('benefits', index, e.target.value)}
                className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                placeholder={`Benefit ${index + 1}`}
              />
              <button onClick={() => removeArrayItem('benefits', index)} className="text-slate-400 hover:text-red-500">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Applied Section (Moved to Bottom) */}
      <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <QrCode className="w-5 h-5 text-slate-500" />
          Metode Lamaran
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              {jobData.applyMethod.type === 'email' ? 'Tautan QR Email API' : 
               jobData.applyMethod.type === 'whatsapp' ? 'Tautan QR Whatsapp API' : 
               jobData.applyMethod.type === 'walkin' ? 'Tautan QR Google Maps Share' : 
               'Tautan QR URL'}
            </label>
            <input 
              type="text" 
              value={jobData.qrLink}
              onChange={(e) => updateField('qrLink', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="https://..."
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Metode Melamar</label>
            <div className="grid grid-cols-3 gap-2 mb-2">
              <button
                onClick={() => updateApplyMethod('type', 'email')}
                disabled={!jobData.contacts.find(c => c.type === 'email')?.value}
                className={`py-2 px-2 sm:px-3 rounded-lg border text-sm font-medium flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 transition-all ${
                  jobData.applyMethod.type === 'email' 
                    ? 'bg-blue-50 border-blue-500 text-blue-700' 
                    : !jobData.contacts.find(c => c.type === 'email')?.value
                      ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                      : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Mail className="w-5 h-5 sm:w-4 sm:h-4" /> 
                <span className="text-xs sm:text-sm">Email</span>
              </button>
              <button
                onClick={() => updateApplyMethod('type', 'whatsapp')}
                disabled={!jobData.contacts.find(c => c.type === 'phone')?.value}
                className={`py-2 px-2 sm:px-3 rounded-lg border text-sm font-medium flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 transition-all ${
                  jobData.applyMethod.type === 'whatsapp' 
                    ? 'bg-green-50 border-green-500 text-green-700' 
                    : !jobData.contacts.find(c => c.type === 'phone')?.value
                      ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                      : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <MessageCircle className="w-5 h-5 sm:w-4 sm:h-4" /> 
                <span className="text-xs sm:text-sm">WhatsApp</span>
              </button>
              <button
                onClick={() => updateApplyMethod('type', 'walkin')}
                className={`py-2 px-2 sm:px-3 rounded-lg border text-sm font-medium flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 transition-all ${
                  jobData.applyMethod.type === 'walkin' 
                    ? 'bg-purple-50 border-purple-500 text-purple-700' 
                    : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <MapPin className="w-5 h-5 sm:w-4 sm:h-4" /> 
                <span className="text-xs sm:text-sm">Walk-In</span>
              </button>
            </div>
            {jobData.applyMethod.type && (
              <div className="text-xs text-slate-500 italic px-1">
                * Otomatis menggunakan data dari {
                  jobData.applyMethod.type === 'email' ? 'Email Kontak' :
                  jobData.applyMethod.type === 'whatsapp' ? 'Nomor Telepon' :
                  'Lokasi Pekerjaan'
                }
              </div>
            )}
          </div>
        </div>
      </motion.div>

    </motion.div>
  );
}
