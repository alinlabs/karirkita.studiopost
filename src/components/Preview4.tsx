import { RefObject } from 'react';
import QRCodeWithLogo from './QRCodeWithLogo';
import { Globe, Mail, Phone, MapPin, ArrowRight, MessageCircle, User } from 'lucide-react';
import { JobData } from '../types';

interface PreviewProps {
  jobData: JobData;
  previewRef?: RefObject<HTMLDivElement | null>;
  rightLogoUrl?: string;
}

export default function Preview4({ jobData, previewRef, rightLogoUrl }: PreviewProps) {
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
    if (len > 50) return 'text-lg';
    if (len > 30) return 'text-xl';
    return 'text-2xl';
  };

  const getLocationFontSize = (text: string) => {
    const len = text.length;
    if (len > 40) return 'text-[9px]';
    if (len > 25) return 'text-[10px]';
    return 'text-xs';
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
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-slate-50">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2" style={{ backgroundColor: `${jobData.themeColor}20` }} />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-100 rounded-full blur-3xl opacity-50 translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="relative z-10 flex-1 flex flex-col p-6 pb-2">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-3">
            {jobData.logoUrl ? (
              <div 
                className={`h-10 w-10 flex items-center justify-center ${jobData.isLogoWrapped ? 'bg-white shadow-sm p-1.5 border border-slate-100' : ''}`}
                style={jobData.isLogoWrapped ? { borderRadius: `${jobData.logoRadius}px` } : {}}
              >
                <img 
                  src={jobData.logoUrl} 
                  alt="Logo" 
                  className="w-full h-full object-contain" 
                  crossOrigin="anonymous" 
                />
              </div>
            ) : (
              <div className="h-10 w-10 bg-slate-200 rounded-xl flex items-center justify-center">
                <span className="text-[8px] font-bold">LOGO</span>
              </div>
            )}
            <div>
              <h2 className="font-bold text-slate-800 leading-none text-sm">{jobData.companyName}</h2>
              <p className="text-[10px] text-slate-500 mt-0.5">Were Hiring</p>
            </div>
          </div>

          {/* KarirKita Label - Aligned with Company Name */}
          <div className="flex flex-col items-end">
            {rightLogoUrl ? (
              <div className="w-10 h-10 flex items-center justify-center">
                 <img 
                   src={rightLogoUrl} 
                   alt="KarirKita" 
                   className="w-full h-full object-contain" 
                   crossOrigin="anonymous" 
                 />
              </div>
            ) : (
              <div className="flex flex-col items-end">
                <span className="text-lg font-extrabold text-slate-800 leading-none tracking-tight">KarirKita</span>
                <span className="text-[10px] font-light text-blank/90 leading-none mt-0.5 drop-shadow-md tracking-wide">www.karirkita.my.id</span>
              </div>
            )}
          </div>
        </div>

        {/* Main CTA Content */}
        <div className="flex-1 flex flex-col items-center justify-center text-center -mt-4">
          <h1 className={`${getTitleFontSize(jobData.jobTitle)} font-extrabold text-slate-900 mb-1 leading-tight`}>
            {jobData.jobTitle}
          </h1>
          <div className="flex items-center gap-2 text-slate-500 mb-4">
            <MapPin className="w-3 h-3" />
            <span className={`font-medium ${getLocationFontSize(jobData.location)}`}>{jobData.location}</span>
          </div>

          {/* QR Card */}
          <div className="bg-white p-4 rounded-2xl shadow-xl border border-slate-100 mb-4 relative group">
            <div className="absolute -inset-1 bg-slate-200 rounded-[20px] opacity-20 group-hover:opacity-30 transition-opacity" />
            <div className="relative flex justify-center">
              {jobData.qrLink ? (
                <QRCodeWithLogo 
                  value={jobData.qrLink} 
                  size={160}
                />
              ) : (
                <div className="w-[160px] h-[160px] bg-slate-100 flex items-center justify-center rounded-lg text-slate-400 text-xs">
                  Tidak ada tautan QR
                </div>
              )}
            </div>
          </div>

          <div className="space-y-0.5 mb-2">
            <p className="text-xs font-semibold text-slate-900 uppercase tracking-wide">Pindai untuk Melamar</p>
            <p className="text-[10px] text-slate-500">atau kunjungi tautan di bawah</p>
            
            {/* Apply Method Display - Moved Here */}
            <div className="flex items-center justify-center gap-1.5 text-slate-700 pt-1">
              {jobData.applyMethod.type === 'email' && <Mail className="w-3 h-3" style={{ color: jobData.themeColor }} />}
              {jobData.applyMethod.type === 'whatsapp' && <MessageCircle className="w-3 h-3" style={{ color: jobData.themeColor }} />}
              {jobData.applyMethod.type === 'walkin' && <MapPin className="w-3 h-3" style={{ color: jobData.themeColor }} />}
              <span className="text-[10px] font-bold break-all leading-tight">
                {jobData.applyMethod.type === 'walkin' ? 'Walk-In: ' : ''}
                {getApplyValue()}
              </span>
            </div>
          </div>

          {jobData.showSalary && jobData.salary && (
             <div className="mt-2 text-center">
                <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Estimasi Gaji</span>
                <div className="font-bold text-slate-800 text-sm">
                  Rp {formatSalary(jobData.salary)} <span className="text-[10px] text-slate-400 font-normal">/ {jobData.paymentMethod || 'Bulan'}</span>
                </div>
             </div>
          )}
        </div>

        {/* Contact Info */}
        <div className="mt-auto space-y-2">
          <div className="bg-white rounded-xl p-2.5 shadow-sm border border-slate-100 grid grid-cols-2 gap-2">
            {jobData.contacts
              .filter(contact => contact.value !== getApplyValue()) // Filter out duplicate apply method
              .map((contact) => (
              <div key={contact.id} className="flex items-center gap-2 text-slate-600">
                <div className="w-5 h-5 rounded-full bg-slate-50 flex items-center justify-center shrink-0">
                  {contact.type === 'website' && <Globe className="w-2.5 h-2.5" style={{ color: jobData.themeColor }} />}
                  {contact.type === 'email' && <Mail className="w-2.5 h-2.5" style={{ color: jobData.themeColor }} />}
                  {contact.type === 'phone' && <Phone className="w-2.5 h-2.5" style={{ color: jobData.themeColor }} />}
                  {contact.type === 'whatsapp' && <MessageCircle className="w-2.5 h-2.5" style={{ color: jobData.themeColor }} />}
                  {contact.type === 'other' && <Globe className="w-2.5 h-2.5" style={{ color: jobData.themeColor }} />}
                </div>
                <span className="text-[10px] font-medium break-all leading-tight">{contact.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* KarirKita Promo Footer */}
      <div className="text-center pb-4 pt-2 px-6 shrink-0 z-20 flex flex-col items-center">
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
