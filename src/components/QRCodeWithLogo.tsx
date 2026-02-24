import QRCode from "react-qr-code";

interface QRCodeWithLogoProps {
  value: string;
  size?: number;
  className?: string;
}

export default function QRCodeWithLogo({ value, size = 128, className }: QRCodeWithLogoProps) {
  const logoUrl = "https://i.imgur.com/anJCyt5.png";
  
  return (
    <div className={`relative inline-block ${className}`} style={{ width: '100%', maxWidth: size, aspectRatio: '1/1' }}>
      <QRCode
        value={value}
        size={size}
        level="H"
        style={{ height: "auto", maxWidth: "100%", width: "100%" }}
        viewBox={`0 0 256 256`}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[24%] h-[24%] bg-white rounded flex items-center justify-center p-[2px] shadow-sm border border-slate-100">
        <img 
          src={logoUrl} 
          alt="Logo" 
          className="w-full h-full object-contain"
          crossOrigin="anonymous"
        />
      </div>
    </div>
  );
}
