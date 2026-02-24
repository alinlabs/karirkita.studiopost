import { RefObject } from 'react';
import { Quote, Globe, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { JobData } from '../types';

interface PreviewProps {
  jobData: JobData;
  previewRef?: RefObject<HTMLDivElement | null>;
  rightLogoUrl?: string;
}

export default function Preview3({ jobData, previewRef, rightLogoUrl }: PreviewProps) {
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

  const getTitleFontSize = (text: string) => {
    const len = text.length;
    if (len > 50) return 'text-sm';
    if (len > 35) return 'text-lg';
    if (len > 20) return 'text-xl';
    return 'text-2xl';
  };

  const getLocationFontSize = (text: string) => {
    const len = text.length;
    if (len > 40) return 'text-[8px]';
    if (len > 25) return 'text-[9px]';
    return 'text-[10px]';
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
      {/* Header with Background - Slightly shorter to give more room */}
      <div className="relative h-40 bg-slate-100 overflow-hidden shrink-0">
        {jobData.contentImageUrl ? (
          <div className="absolute inset-0 z-0">
            <img 
              src={jobData.contentImageUrl} 
              alt="Background" 
              className="w-full h-full object-cover" 
              crossOrigin="anonymous" 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/40" />
          </div>
        ) : (
          <div className="absolute inset-0 bg-slate-800" />
        )}
        
        <div className="relative z-10 h-full flex flex-col justify-center px-8">
          <div className="flex items-start justify-between w-full">
            <div className="flex items-start gap-3 mb-2">
              {jobData.logoUrl && (
                <div 
                  className={`h-10 w-10 flex items-center justify-center ${jobData.isLogoWrapped ? 'bg-white p-1.5 shadow-sm' : ''}`}
                  style={jobData.isLogoWrapped ? { borderRadius: `${jobData.logoRadius}px` } : {}}
                >
                  <img 
                    src={jobData.logoUrl} 
                    alt="Logo" 
                    className="w-full h-full object-contain" 
                    crossOrigin="anonymous" 
                  />
                </div>
              )}
              <div className="flex flex-col">
                <span className="text-white/60 font-medium tracking-wider uppercase text-[10px] leading-none">Description</span>
                <span className="text-white font-bold text-sm leading-tight mt-1">{jobData.companyName}</span>
              </div>
            </div>

            {/* KarirKita Label - Aligned with Job Description */}
            <div className="flex flex-col items-end">
              {rightLogoUrl ? (
                <div className="w-10 h-10 flex items-center justify-center">
                  <img 
                    src={rightLogoUrl} 
                    alt="KarirKita" 
                    className="w-full h-full object-contain drop-shadow-sm" 
                    crossOrigin="anonymous" 
                  />
                </div>
              ) : (
                <div className="flex flex-col items-end">
                  <span className="text-lg font-extrabold text-white leading-none drop-shadow-md tracking-tight">KarirKita</span>
                  <span className="text-[10px] font-light text-white/90 leading-none mt-0.5 drop-shadow-md tracking-wide">www.karirkita.my.id</span>
                </div>
              )}
            </div>
          </div>
          <h1 className={`${getTitleFontSize(jobData.jobTitle)} font-bold text-white leading-tight mt-1`}>
            {jobData.jobTitle}
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-white relative z-10 rounded-t-[32px] -mt-6 px-8 pt-8 pb-6 flex flex-col overflow-hidden">
        <div className="flex-1 flex flex-col justify-between gap-4">
          {/* About Section */}
          <div className="shrink-0">
            <h3 className="text-sm font-bold text-slate-800 mb-2 uppercase tracking-wide border-b border-slate-100 pb-1">Tentang Pekerjaan</h3>
            <p className="text-xs text-slate-600 leading-relaxed text-justify">
              {jobData.description}
            </p>
          </div>

          {/* Benefits Section */}
          {jobData.benefits.length > 0 && (
            <div className="shrink-0">
              <h3 className="text-sm font-bold text-slate-800 mb-2 uppercase tracking-wide border-b border-slate-100 pb-1">Fasilitas & Benefit</h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                {jobData.benefits.slice(0, 4).map((benefit, index) => (
                  <li key={index} className="flex items-start gap-2 text-xs text-slate-600">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0" style={{ backgroundColor: jobData.themeColor }} />
                    <span className="leading-tight truncate">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}


          {/* Contact & Location Section */}
          <div className="pt-2">
            <h3 className="text-sm font-bold text-slate-800 mb-2 uppercase tracking-wide border-b border-slate-100 pb-1">Kontak & Lokasi</h3>
            <div className="grid grid-cols-2 gap-6">
              {/* Left Column: Contacts */}
              <div className="space-y-2">
                {jobData.contacts.map((contact) => (
                  <div key={contact.id} className="flex items-center gap-2 text-slate-600">
                    <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center shrink-0">
                      {contact.type === 'website' && <Globe className="w-3 h-3" style={{ color: jobData.themeColor }} />}
                      {contact.type === 'email' && <Mail className="w-3 h-3" style={{ color: jobData.themeColor }} />}
                      {contact.type === 'phone' && <Phone className="w-3 h-3" style={{ color: jobData.themeColor }} />}
                      {contact.type === 'whatsapp' && <MessageCircle className="w-3 h-3" style={{ color: jobData.themeColor }} />}
                      {contact.type === 'other' && <Globe className="w-3 h-3" style={{ color: jobData.themeColor }} />}
                    </div>
                    <span className="text-[10px] font-medium truncate">{contact.value}</span>
                  </div>
                ))}
              </div>

              {/* Right Column: Location */}
              <div className="space-y-2">
                {jobData.location && (
                  <div className="flex items-start gap-2 text-slate-600">
                    <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center shrink-0">
                      <MapPin className="w-3 h-3" style={{ color: jobData.themeColor }} />
                    </div>
                    <span className={`${getLocationFontSize(jobData.location)} font-medium leading-tight`}>{jobData.location}</span>
                  </div>
                )}
                
                {jobData.showSalary && jobData.salary && (
                  <div className="flex items-start gap-2 text-slate-600">
                    <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center shrink-0">
                      <span className="text-[10px] font-bold" style={{ color: jobData.themeColor }}>Rp</span>
                    </div>
                    <div className="flex flex-col leading-none">
                      <span className="text-xs font-bold">{formatSalary(jobData.salary)}</span>
                      <span className="text-[8px] text-slate-400">/ {jobData.paymentMethod || 'Bulan'}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-4 pt-2 border-t border-slate-100 flex justify-between items-center">
          <div className="text-[8px] text-slate-400 font-medium max-w-[70%] truncate">
             
          </div>
        </div>
      </div>

      {/* KarirKita Promo Footer */}
      <div className="h-auto pb-4 flex flex-col items-center justify-center shrink-0">
        <span className="text-[10px] text-slate-500 font-medium tracking-wide leading-tight">
          Pasang Iklan Dan Promosi
        </span>
        <span className="text-[10px] text-slate-500 font-medium tracking-wide leading-tight">
          Hubungi <span className="font-bold text-slate-600">0818-07000-54</span> atau Kunjungi <span className="font-bold text-slate-600">www.karirkita.my.id</span>
        </span>
      </div>
    </div>
  );
}
