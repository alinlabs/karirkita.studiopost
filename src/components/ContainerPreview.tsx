import { useRef, useState, useEffect } from 'react';
import { Download, Loader2, Package } from 'lucide-react';
import { toPng } from 'html-to-image';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { JobData } from '../types';
import Preview1 from './Preview1';
import Preview2 from './Preview2';
import Preview3 from './Preview3';
import Preview4 from './Preview4';

interface ContainerPreviewProps {
  jobData: JobData;
  rightLogoUrl?: string;
}

export default function ContainerPreview({ jobData, rightLogoUrl }: ContainerPreviewProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [activeTab, setActiveTab] = useState<number>(0);
  const [scale, setScale] = useState(1);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const preview1Ref = useRef<HTMLDivElement>(null);
  const preview2Ref = useRef<HTMLDivElement>(null);
  const preview3Ref = useRef<HTMLDivElement>(null);
  const preview4Ref = useRef<HTMLDivElement>(null);

  const refs = [preview1Ref, preview2Ref, preview3Ref, preview4Ref];
  const names = ['Cover', 'Content', 'Description', 'CTA'];

  // Auto-scale logic
  useEffect(() => {
    const updateScale = () => {
      if (!containerRef.current) return;
      const { width, height } = containerRef.current.getBoundingClientRect();
      // Add some padding (e.g., 32px total)
      const padding = 40;
      const availableWidth = width - padding;
      const availableHeight = height - padding;
      
      const scaleX = availableWidth / 480;
      const scaleY = availableHeight / 600;
      
      // Fit within container, max scale 1.1 to avoid too much blur/pixelation
      const newScale = Math.min(scaleX, scaleY, 1.1); 
      setScale(newScale);
    };

    const observer = new ResizeObserver(updateScale);
    if (containerRef.current) observer.observe(containerRef.current);
    
    // Initial call
    updateScale();

    return () => observer.disconnect();
  }, []);

  const generateImage = async (ref: React.RefObject<HTMLDivElement | null>) => {
    if (!ref.current) return null;
    try {
      // Force a small delay to ensure rendering
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Use toPng with high quality settings
      return await toPng(ref.current, { 
        quality: 1.0,
        pixelRatio: 3, // Increase resolution (3x is good for high DPI)
        cacheBust: true,
        backgroundColor: '#ffffff',
      });
    } catch (error) {
      console.error("Error generating image:", error);
      // Retry with standard settings if high quality fails
      try {
         console.log("Retrying export with standard settings...");
         return await toPng(ref.current, { 
            quality: 0.95,
            pixelRatio: 2,
            cacheBust: true,
            backgroundColor: '#ffffff'
         });
      } catch (retryError) {
         console.error("Retry failed:", retryError);
         // Last resort retry
         try {
            return await toPng(ref.current, { 
               backgroundColor: '#ffffff'
            });
         } catch (finalError) {
            throw finalError;
         }
      }
    }
  };

  const handleDownloadSingle = async (index: number) => {
    setIsExporting(true);
    try {
      const dataUrl = await generateImage(refs[index]);
      if (dataUrl) {
        const link = document.createElement('a');
        link.download = `job-post-${names[index].toLowerCase()}-${jobData.jobTitle.replace(/\s+/g, '-').toLowerCase()}.png`;
        link.href = dataUrl;
        link.click();
      }
    } catch (err) {
      console.error('Failed to export image', err);
    } finally {
      setIsExporting(false);
    }
  };

  const handleDownloadAllZip = async () => {
    setIsExporting(true);
    try {
      const zip = new JSZip();
      const folder = zip.folder(`job-post-${jobData.jobTitle.replace(/\s+/g, '-').toLowerCase()}`);
      
      if (!folder) return;

      // Generate all images
      const promises = refs.map(async (ref, index) => {
        const dataUrl = await generateImage(ref);
        if (dataUrl) {
          // Remove data:image/png;base64, prefix
          const base64Data = dataUrl.split(',')[1];
          folder.file(`${index + 1}-${names[index]}.png`, base64Data, { base64: true });
        }
      });

      await Promise.all(promises);
      
      const content = await zip.generateAsync({ type: "blob" });
      saveAs(content, `job-post-bundle-${jobData.jobTitle.replace(/\s+/g, '-').toLowerCase()}.zip`);

    } catch (err) {
      console.error('Failed to export zip', err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="flex flex-col h-full w-full relative">
      {/* Header Bar: Tabs & Actions - Desktop Top Bar / Mobile Bottom Sheet */}
      <div className={`
        flex items-center justify-between px-6 py-4 bg-transparent shrink-0 gap-4
        lg:static
        fixed bottom-0 left-0 right-0 z-50 border-t shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] lg:shadow-none lg:border-none
      `}>
        {/* Tabs */}
        <div className="flex bg-slate-100 p-1 rounded-lg overflow-x-auto max-w-full no-scrollbar">
          {names.map((name, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={`py-1.5 px-3 rounded-md text-xs font-medium transition-all whitespace-nowrap ${
                activeTab === i 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        {/* Actions - Icon Only */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => handleDownloadSingle(activeTab)}
            disabled={isExporting}
            title="Download Current Image"
            className="flex items-center justify-center w-9 h-9 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors text-slate-700 disabled:opacity-50"
          >
            {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
          </button>
          
          <button
            onClick={handleDownloadAllZip}
            disabled={isExporting}
            title="Download All as ZIP"
            className="flex items-center justify-center w-9 h-9 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm disabled:opacity-50"
          >
            {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Package className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Preview Area - Auto Scaling */}
      <div ref={containerRef} className="flex-1 flex items-center justify-center bg-transparent overflow-hidden relative p-4 lg:pb-4 pb-24">
        <div 
          style={{ 
            transform: `scale(${scale})`, 
            width: '480px', 
            height: '600px',
            transformOrigin: 'center',
            transition: 'transform 0.2s ease-out'
          }}
          className="rounded-none bg-white shrink-0 shadow-lg"
        >
          {/* Active Preview - Visible to User */}
          <div className="w-full h-full">
            {activeTab === 0 && <Preview1 jobData={jobData} rightLogoUrl={rightLogoUrl} />}
            {activeTab === 1 && <Preview2 jobData={jobData} rightLogoUrl={rightLogoUrl} />}
            {activeTab === 2 && <Preview3 jobData={jobData} rightLogoUrl={rightLogoUrl} />}
            {activeTab === 3 && <Preview4 jobData={jobData} rightLogoUrl={rightLogoUrl} />}
          </div>
        </div>

        {/* Hidden Previews for Capture - Rendered off-screen but fully visible to DOM */}
        <div 
          className="fixed top-0 left-0 flex flex-col gap-4" 
          style={{ 
            zIndex: -1000, 
            width: '480px',
            visibility: 'visible', // Explicitly visible
            opacity: 0.01 // Almost invisible but technically rendered
          }}
        >
          <div className="bg-white">
            <Preview1 jobData={jobData} previewRef={preview1Ref} rightLogoUrl={rightLogoUrl} />
          </div>
          <div className="bg-white">
            <Preview2 jobData={jobData} previewRef={preview2Ref} rightLogoUrl={rightLogoUrl} />
          </div>
          <div className="bg-white">
            <Preview3 jobData={jobData} previewRef={preview3Ref} rightLogoUrl={rightLogoUrl} />
          </div>
          <div className="bg-white">
            <Preview4 jobData={jobData} previewRef={preview4Ref} rightLogoUrl={rightLogoUrl} />
          </div>
        </div>
      </div>
    </div>
  );
}
