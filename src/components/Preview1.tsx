import { RefObject } from 'react';
import { Globe, Mail, Phone, MapPin } from 'lucide-react';
import { JobData } from '../types';

interface PreviewProps {
  jobData: JobData;
  previewRef?: RefObject<HTMLDivElement | null>;
  rightLogoUrl?: string;
}

export default function Preview1({ jobData, previewRef, rightLogoUrl }: PreviewProps) {
  // Helper to format salary
  const formatSalary = (salary: string) => {
    const numericString = salary.replace(/\D/g, '');
    const number = parseFloat(numericString);
    if (isNaN(number)) return salary;
    
    return new Intl.NumberFormat('id-ID').format(number);
  };

  // Helper to get apply value
  const getApplyValue = () => {
    if (jobData.applyMethod.type === 'email') return jobData.contacts.find(c => c.type === 'email')?.value || '-';
    if (jobData.applyMethod.type === 'whatsapp') return jobData.contacts.find(c => c.type === 'phone')?.value || '-';
    if (jobData.applyMethod.type === 'walkin') return jobData.location || '-';
    return jobData.applyMethod.value;
  };

  // Helper to get title font size
  const getTitleFontSize = (text: string) => {
    const len = text.length;
    if (len > 40) return 'text-xl';
    if (len > 25) return 'text-2xl';
    if (len > 15) return 'text-3xl';
    return 'text-4xl';
  };

  return (
    <div 
      ref={previewRef}
      className="relative bg-white overflow-hidden flex flex-col"
      style={{
        width: '480px',
        height: '600px', 
        flexShrink: 0,
        borderRadius: '0px',
        border: 'none',
        boxShadow: 'none'
      }}
    >
      {/* Full Background Image */}
      <div className="absolute inset-0 z-0">
        {jobData.contentImageUrl ? (
          <img 
            src={jobData.contentImageUrl} 
            alt="Background" 
            className="w-full h-full object-cover" 
            crossOrigin="anonymous" 
          />
        ) : (
          <div className="w-full h-full bg-slate-200 flex items-center justify-center">
            <span className="text-slate-400 font-bold text-xl uppercase tracking-widest">Isi Gambar Disini</span>
          </div>
        )}
        {/* Overlays */}
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/80 to-transparent" />
        <div 
          className="absolute inset-x-0 bottom-0 h-64" 
          style={{ background: `linear-gradient(to top, ${jobData.themeColor}, ${jobData.themeColor}00)` }} 
        />
      </div>

      {/* Top Section: Logos */}
      <div className="relative z-10 flex items-start justify-between p-6">
        <div className="flex items-start gap-3">
          {jobData.logoUrl ? (
            <div 
              className={`flex items-center justify-center ${jobData.isLogoWrapped ? 'h-12 min-w-[3rem] bg-white p-1 shadow-md' : 'h-12'}`}
              style={jobData.isLogoWrapped ? { borderRadius: `${jobData.logoRadius}px` } : {}}
            >
              <img 
                src={jobData.logoUrl} 
                alt="Company Logo" 
                className="w-full h-full object-contain" 
                crossOrigin="anonymous" 
              />
            </div>
          ) : (
            <div className="h-12 w-12 bg-white/20 backdrop-blur-sm rounded flex items-center justify-center">
              <span className="text-[10px] text-white font-bold">LOGO</span>
            </div>
          )}
          
          <div className="flex flex-col">
            <h1 className="text-xl font-bold text-white drop-shadow-md tracking-wide leading-none">
              {jobData.companyName}
            </h1>
            <span className="text-xs text-white/80 font-medium tracking-wider uppercase mt-1">
              Were Hiring
            </span>
          </div>
        </div>

        {/* KarirKita Label - Aligned with Company Name */}
        <div className="flex flex-col items-end">
          {rightLogoUrl ? (
            <div className="w-12 h-12 flex items-center justify-center">
              <img 
                src={rightLogoUrl} 
                alt="KarirKita" 
                className="w-full h-full object-contain drop-shadow-md" 
                crossOrigin="anonymous" 
              />
            </div>
          ) : (
            <div className="flex flex-col items-end">
              <span className="text-xl font-extrabold text-white leading-none drop-shadow-md tracking-tight">KarirKita</span>
              <span className="text-[10px] font-light text-white/90 leading-none mt-0.5 drop-shadow-md tracking-wide">www.karirkita.my.id</span>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Section: Job Title & Salary */}
      <div className="absolute bottom-12 left-0 right-0 p-8 z-10 flex flex-col items-center text-center">
        <div className="mb-2 px-4 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold uppercase tracking-widest">
          Were Hiring
        </div>
        
        <h2 className={`${getTitleFontSize(jobData.jobTitle)} font-extrabold text-white mb-4 leading-tight drop-shadow-lg`}>
          {jobData.jobTitle}
        </h2>

        {jobData.showSalary && jobData.salary && (
          <div className="flex items-center gap-2 bg-white text-slate-900 px-6 py-3 rounded-xl shadow-lg transform translate-y-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Gaji</span>
            <div className="h-4 w-px bg-slate-300 mx-1" />
            <span className="text-xl font-bold">
              Rp {formatSalary(jobData.salary)}
            </span>
            <span className="text-xs font-medium text-slate-500">
              / {jobData.paymentMethod || 'Bulan'}
            </span>
          </div>
        )}
      </div>



      {/* KarirKita Promo Footer */}
      <div className="absolute bottom-3 left-0 right-0 h-auto z-30 flex flex-col items-center justify-center">
        <span className="text-[11px] text-white font-medium tracking-wide drop-shadow-md leading-none mb-0.5">
          Pasang Iklan Dan Promosi
        </span>
        <span className="text-[11px] text-white font-medium tracking-wide drop-shadow-md leading-none">
          Hubungi <span className="font-bold">0818-07000-54</span> atau Kunjungi <span className="font-bold">www.karirkita.my.id</span>
        </span>
      </div>
    </div>
  );
}
