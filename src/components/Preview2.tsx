import { RefObject } from 'react';
import QRCodeWithLogo from './QRCodeWithLogo';
import { Briefcase, CheckCircle2, Globe, Phone, Mail, MapPin, Gift, MessageCircle, User } from 'lucide-react';
import { JobData } from '../types';

interface PreviewProps {
  jobData: JobData;
  previewRef?: RefObject<HTMLDivElement | null>;
  rightLogoUrl?: string;
}

export default function Preview2({ jobData, previewRef, rightLogoUrl }: PreviewProps) {
  
  // Helper to scale font size based on length to keep it single line
  const getPositionFontSize = (text: string) => {
    const len = text.length;
    if (len > 35) return 'text-[10px]';
    if (len > 30) return 'text-xs';
    if (len > 25) return 'text-sm';
    if (len > 20) return 'text-base';
    if (len > 15) return 'text-lg';
    return 'text-xl';
  };

  const getLocationFontSize = (text: string) => {
    const len = text.length;
    if (len > 40) return 'text-[8px]';
    if (len > 25) return 'text-[9px]';
    return 'text-[10px]';
  };

  // Dynamic spacing based on content density
  const qualCount = jobData.qualifications.filter(Boolean).length;
  const termCount = jobData.terms.filter(Boolean).length;
  const benefitCount = jobData.benefits ? jobData.benefits.filter(Boolean).length : 0;
  const totalItems = qualCount + termCount + benefitCount;
  
  // Proportional flex values (min 1 to avoid 0)
  const qFlex = Math.max(qualCount, 1);
  const tFlex = Math.max(termCount, 1);
  const bFlex = Math.max(benefitCount, 1);

  const itemTextSize = totalItems > 12 ? 'text-[10px]' : 'text-[11px]';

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
      {/* 1. HEADER SECTION - Taller height (350px) with overlay content */}
      <div className="relative w-full h-[350px] overflow-hidden bg-slate-100">
        {/* Background Content Image */}
        {jobData.contentImageUrl ? (
          <div className="absolute inset-0 z-0">
            <img 
              src={jobData.contentImageUrl} 
              alt="Background" 
              className="w-full h-full object-cover" 
              crossOrigin="anonymous" 
            />
            {/* Top Gradient - Darker for Logo visibility */}
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/80 via-black/40 to-transparent" />
            {/* Bottom Gradient - For Text Visibility - Reduced to 35% height */}
            <div className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-white via-white/90 to-transparent" />
          </div>
        ) : (
          <div className="absolute inset-0 z-0 bg-slate-200 flex items-center justify-center">
            <span className="text-slate-400 font-bold text-xl uppercase tracking-widest">Isi Gambar Disini</span>
          </div>
        )}

        {/* Top Bar: Logo & Brand */}
        <div className="relative z-10 flex items-start justify-between p-6">
          {/* Left: Company Logo (User Uploaded) & Name */}
          <div className="flex items-start gap-3">
            {jobData.logoUrl ? (
              <div 
                className={`flex items-center justify-center ${jobData.isLogoWrapped ? 'h-10 min-w-[2.5rem] bg-white p-1 shadow-md' : 'h-10'}`}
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
              <div className="h-10 w-10 bg-white/20 backdrop-blur-sm rounded flex items-center justify-center">
                <span className="text-[8px] text-white font-bold">LOGO</span>
              </div>
            )}
            
            <div className="flex flex-col">
              <h1 className="text-lg font-bold text-white drop-shadow-md tracking-wide leading-none">
                {jobData.companyName}
              </h1>
              <span className="text-[10px] text-white/80 font-medium tracking-wider uppercase mt-0.5">
                Were Hiring
              </span>
            </div>
          </div>

          {/* KarirKita Label - Aligned with Company Name */}
          <div className="flex flex-col items-end">
            {rightLogoUrl ? (
              <div className="w-10 h-10 flex items-center justify-center">
                <img 
                  src={rightLogoUrl} 
                  alt="KarirKita" 
                  className="w-full h-full object-contain drop-shadow-md" 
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

        {/* Bottom Overlay: Location & Position */}
        <div className="absolute bottom-0 left-0 right-0 px-4 pb-1 z-15 flex items-end justify-between">
            {/* Location */}
            {jobData.location && (
              <div className="flex items-center gap-1.5 text-slate-800">
                <MapPin className="w-3.5 h-3.5" />
                <span className={`${getLocationFontSize(jobData.location)} font-semibold uppercase tracking-wide`}>{jobData.location}</span>
              </div>
            )}
            
            {/* Position */}
            <div className="text-right max-w-[60%]">
              <div className="text-[8px] font-bold uppercase tracking-wider text-slate-500">Posisi Dibutuhkan</div>
              <h2 className={`font-bold leading-tight text-slate-900 ${getPositionFontSize(jobData.jobTitle)}`}>
                {jobData.jobTitle}
              </h2>
            </div>
        </div>
      </div>

      {/* 3. MAIN CONTENT BODY */}
      <div className="flex-1 bg-white p-6 pt-2 flex flex-col">
        
        <div className="flex gap-6 h-full">
          {/* Left Column: Qualifications & Terms */}
          <div className="flex-1 flex flex-col h-full gap-2">
            
            {/* Qualifications */}
            <div className="flex flex-col" style={{ flex: qFlex }}>
              <h3 className="shrink-0 flex items-center gap-2 font-bold text-sm mb-2" style={{ color: jobData.themeColor }}>
                <div className="p-1 rounded-full bg-blue-100">
                  <Briefcase className="w-3 h-3" style={{ color: jobData.themeColor }} />
                </div>
                Kualifikasi
              </h3>
              <ul className="flex-1 flex flex-col justify-between py-1">
                {jobData.qualifications.map((req, i) => req && (
                  <li key={i} className={`flex items-start gap-1.5 ${itemTextSize} text-slate-700 font-medium`}>
                    <span className="mt-1 w-1 h-1 rounded-full bg-slate-400 flex-shrink-0" />
                    <span className="leading-tight">{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Terms */}
            <div className="flex flex-col" style={{ flex: tFlex }}>
              <h3 className="shrink-0 flex items-center gap-2 font-bold text-sm mb-2" style={{ color: jobData.themeColor }}>
                <div className="p-1 rounded-full bg-blue-100">
                  <CheckCircle2 className="w-3 h-3" style={{ color: jobData.themeColor }} />
                </div>
                Syarat & Ketentuan
              </h3>
              <ul className="flex-1 flex flex-col justify-between py-1">
                {jobData.terms.map((term, i) => term && (
                  <li key={i} className={`flex items-start gap-1.5 ${itemTextSize} text-slate-700 font-medium`}>
                    <span className="mt-1 w-1 h-1 rounded-full bg-slate-400 flex-shrink-0" />
                    <span className="leading-tight">{term}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits */}
            {jobData.benefits && jobData.benefits.length > 0 && (
              <div className="flex flex-col mt-2">
                <h3 className="shrink-0 flex items-center gap-2 font-bold text-sm mb-2" style={{ color: jobData.themeColor }}>
                  <div className="p-1 rounded-full bg-blue-100">
                    <Gift className="w-3 h-3" style={{ color: jobData.themeColor }} />
                  </div>
                  Fasilitas & Benefit
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {jobData.benefits.map((benefit, i) => benefit && (
                    <span key={i} className="px-2 py-1 rounded bg-slate-50 text-[10px] font-semibold text-slate-600 border border-slate-200">
                      {benefit}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: QR Code & Position */}
          <div className="w-40 flex flex-col justify-end gap-4">
            
            <div 
              className="rounded-xl p-4 shadow-lg text-center"
              style={{ backgroundColor: jobData.themeColor }}
            >
              <div className="text-white font-bold text-sm mb-3">Lamar Sekarang</div>
              <div className="bg-white p-2 rounded-lg mb-2">
                <div className="aspect-square w-full flex items-center justify-center">
                  {jobData.qrLink ? (
                    <QRCodeWithLogo 
                      value={jobData.qrLink} 
                      size={256}
                    />
                  ) : (
                    <div className="text-xs text-slate-400">Tidak ada tautan</div>
                  )}
                </div>
              </div>
              <div className="text-[10px] text-blue-100 truncate font-medium flex flex-col items-center leading-tight">
                <span className="opacity-80 text-[8px] uppercase tracking-wide">
                  {jobData.applyMethod.type === 'walkin' ? 'Walk-In Interview' : 'Atau Kirim Ke'}
                </span>
                <div className="flex items-center gap-1 mt-0.5">
                  {jobData.applyMethod.type === 'whatsapp' && <MessageCircle className="w-3 h-3" />}
                  {jobData.applyMethod.type === 'email' && <Mail className="w-3 h-3" />}
                  {jobData.applyMethod.type === 'walkin' && <MapPin className="w-3 h-3" />}
                  <span className="font-bold">{getApplyValue()}</span>
                </div>
              </div>
            </div>

            {/* Salary - Right Aligned (Restored) */}
            {jobData.showSalary && jobData.salary && (
              <div className="text-right mt-1">
                <div className="font-bold text-slate-700 flex items-baseline justify-end gap-1">
                  <span className="text-[10px] font-normal text-slate-500">Rp</span>
                  <span className="text-lg leading-none">{formatSalary(jobData.salary)}</span>
                  <span className="text-[10px] font-normal text-slate-500">/ {jobData.paymentMethod || 'Bulan'}</span>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* 4. FOOTER */}
      <div 
        className="w-[94%] mx-auto mb-3 rounded-full py-1.5 px-4 flex items-center justify-center gap-3 shadow-lg"
        style={{ backgroundColor: jobData.themeColor }}
      >
        {jobData.contacts.slice(0, 3).map((contact) => (
          <div key={contact.id} className="flex items-center gap-1 text-white shrink-0">
            {contact.type === 'website' && <Globe className="w-2.5 h-2.5 text-white" />}
            {contact.type === 'email' && <Mail className="w-2.5 h-2.5 text-white" />}
            {contact.type === 'phone' && <Phone className="w-2.5 h-2.5 text-white" />}
            {contact.type === 'whatsapp' && <MessageCircle className="w-2.5 h-2.5 text-white" />}
            <span className="text-[9px] font-medium whitespace-nowrap">{contact.value}</span>
          </div>
        ))}
      </div>
      
      {/* KarirKita Promo Footer - Replaces Address Position */}
      <div className="text-center pb-4 pt-1 px-6 flex flex-col items-center">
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
