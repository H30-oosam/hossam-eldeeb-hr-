import { Search, Bell, User, Sparkles, Moon, Sun } from 'lucide-react';
import { useState } from 'react';

export default function Header({ onToggleAI }: { onToggleAI: () => void }) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <header className="h-16 bg-white border-b border-slate-200 fixed top-0 left-0 right-64 z-40 px-8 flex items-center justify-between shadow-sm transition-all duration-300">
      <div className="flex items-center gap-4 w-full max-w-md">
        <div className="relative w-full text-slate-400 focus-within:text-brand-secondary">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2" size={16} />
          <input 
            type="text" 
            placeholder="بحث سريع في النظام..." 
            className="w-full pr-10 pl-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-xs focus:outline-none focus:ring-2 focus:ring-brand-secondary transition-all"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <button 
          onClick={onToggleAI}
          className="flex items-center gap-2 bg-brand-secondary/10 text-brand-secondary px-4 py-2 rounded-lg transition-all hover:bg-brand-secondary/20 font-bold text-xs"
        >
          <Sparkles size={16} />
          <span>مساعد الذكاء الاصطناعي</span>
        </button>
        
        <div className="flex items-center gap-4 border-r border-slate-200 pr-6 mr-2">
          <div className="flex items-center gap-2 text-[10px] font-bold bg-slate-100 px-3 py-1.5 rounded-md text-slate-500 uppercase tracking-wider">
            القاهرة - 10:45 ص
          </div>

          <div className="flex items-center gap-1">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-all"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            
            <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-all relative">
              <Bell size={18} />
              <span className="absolute top-1.5 left-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
