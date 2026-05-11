import { useState } from 'react';
import { Lock, Mail, ChevronRight, Sparkles, Building2 } from 'lucide-react';

interface LoginProps {
  onLogin: (role: string) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login delay
    setTimeout(() => {
      if (email.includes('admin')) {
        onLogin('Super Admin');
      } else {
        onLogin('Employee');
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex font-sans overflow-hidden">
      {/* Visual Side */}
      <div className="hidden lg:flex flex-1 bg-[#0F172A] relative overflow-hidden items-center justify-center p-12">
        <div className="absolute top-0 left-0 w-full h-full opacity-20">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-sky-500 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="relative z-10 max-w-lg text-right">
          <div className="w-16 h-16 bg-sky-500 rounded-2xl flex items-center justify-center text-white font-black text-3xl italic shadow-2xl shadow-sky-500/20 mb-8 mr-auto lg:mr-0">H</div>
          <h1 className="text-4xl font-black text-white leading-tight mb-4">نظام HossamELwardany لإدارة الموارد البشرية</h1>
          <p className="text-slate-400 text-lg leading-relaxed">الجيل القادم من أنظمة إدارة الموظفين، الحضور، والرواتب المدعومة بالذكاء الاصطناعي.</p>
          
          <div className="mt-12 grid grid-cols-2 gap-6">
            <div className="bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10">
              <Sparkles className="text-sky-400 mb-2" size={20} />
              <p className="text-white text-xs font-bold">ذكاء اصطناعي مدمج</p>
            </div>
            <div className="bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10">
              <Building2 className="text-sky-400 mb-2" size={20} />
              <p className="text-white text-xs font-bold">إدارة شركات متعددة</p>
            </div>
          </div>
        </div>
      </div>

      {/* Login Form Side */}
      <div className="w-full lg:w-[480px] bg-white flex flex-col justify-center p-8 lg:p-16 relative">
        <div className="max-w-sm mx-auto w-full">
          <div className="mb-12">
            <h2 className="text-3xl font-black text-slate-800 mb-2">تسجيل الدخول</h2>
            <p className="text-slate-500 text-sm font-medium">مرحباً بك مجدداً! يرجى إدخال بياناتك للوصول.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600">البريد الإلكتروني</label>
              <div className="relative">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com" 
                  className="w-full pr-10 pl-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all text-sm"
                  required
                />
                <Mail className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              </div>
              <p className="text-[10px] text-slate-400 italic">جرب "admin@test.com" للمدير أو أي ايميل للموظف</p>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-slate-600">كلمة المرور</label>
                <a href="#" className="text-xs text-sky-600 font-bold hover:underline">نسيت كلمة المرور؟</a>
              </div>
              <div className="relative">
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="w-full pr-10 pl-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all text-sm"
                  required
                />
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" id="remember" className="w-4 h-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500" />
              <label htmlFor="remember" className="text-xs text-slate-600 font-medium cursor-pointer">تذكرني لمدة 30 يوم</label>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-[#0F172A] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 group"
            >
              {isLoading ? (
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              ) : (
                <>
                  <span>دخول للنظام</span>
                  <ChevronRight size={20} className="group-hover:translate-x-[-4px] transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-12 pt-12 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400 font-medium">لا تملك حساباً؟ يرجى مراجعة قسم الموارد البشرية (HR)</p>
          </div>
        </div>
        
        {/* Footer info */}
        <div className="absolute bottom-8 left-0 right-0 text-center">
          <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest">© 2026 HossamELwardany HR System</p>
        </div>
      </div>
    </div>
  );
}
