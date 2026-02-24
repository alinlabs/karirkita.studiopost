import { Eye } from 'lucide-react';

interface NavbarProps {
  onTogglePreview: () => void;
  showPreview: boolean;
}

export default function Navbar({ onTogglePreview, showPreview }: NavbarProps) {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 h-16 shrink-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img 
            src="https://i.imgur.com/anJCyt5.png" 
            alt="KarirKita Studio" 
            className="h-8 w-auto object-contain"
          />
          <h1 className="text-lg sm:text-xl font-bold text-slate-800 truncate max-w-[150px] sm:max-w-none">
            KarirKita Studio
          </h1>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Preview Toggle (Mobile Only) */}
          <button
            onClick={onTogglePreview}
            className={`lg:hidden p-2 rounded-lg border transition-colors ${
              showPreview 
                ? 'bg-blue-50 border-blue-200 text-blue-600' 
                : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Eye className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
