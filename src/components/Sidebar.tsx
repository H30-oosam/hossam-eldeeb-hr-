import { 
  LayoutDashboard, 
  Users, 
  CalendarCheck, 
  Wallet, 
  FileText, 
  UserPlus, 
  TrendingUp, 
  GraduationCap, 
  MessageSquare, 
  Bell, 
  Settings, 
  ShieldCheck, 
  LogOut 
} from 'lucide-react';
import { cn } from '../lib/utils';

const navItems = [
  { id: 'dashboard', label: 'لوحة القيادة', icon: LayoutDashboard },
  { id: 'employees', label: 'الموظفين', icon: Users },
  { id: 'attendance', label: 'الحضور والانصراف', icon: CalendarCheck },
  { id: 'payroll', label: 'الرواتب', icon: Wallet },
  { id: 'leaves', label: 'الإجازات', icon: FileText },
  { id: 'recruitment', label: 'التوظيف', icon: UserPlus },
  { id: 'performance', label: 'تقييم الأداء', icon: TrendingUp },
  { id: 'training', label: 'التدريب', icon: GraduationCap },
  { id: 'onboarding', label: 'التجهيز (Onboarding)', icon: ShieldCheck },
  { id: 'complaints', label: 'الشكاوى والاقتراحات', icon: MessageSquare },
  { id: 'reports', label: 'التقارير التحليلية', icon: TrendingUp },
];

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userRole: string;
  onLogout: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, userRole, onLogout }: SidebarProps) {
  const filteredNavItems = userRole === 'Employee' 
    ? navItems.filter(item => ['profile', 'dashboard', 'leaves', 'complaints', 'training'].includes(item.id))
    : navItems;

  return (
    <aside className="w-64 bg-[#0F172A] text-white flex flex-col shadow-2xl h-screen fixed right-0 top-0 overflow-y-auto z-50 transition-all duration-300">
      <div className="p-6 flex items-center gap-3 border-b border-slate-700">
        <div className="w-10 h-10 bg-[#0EA5E9] rounded-lg flex items-center justify-center font-bold text-xl italic shrink-0 shadow-lg shadow-sky-500/20">H</div>
        <div className="flex flex-col overflow-hidden">
          <span className="text-sm font-bold tracking-tight truncate">HossamELwardany</span>
          <span className="text-[10px] text-slate-400 uppercase tracking-widest">HR System v2.0</span>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {filteredNavItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-200 group text-right",
              activeTab === item.id 
                ? "bg-[#1E293B] text-[#0EA5E9] shadow-inner font-bold" 
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            )}
          >
            <item.icon size={18} className={cn(
              "transition-transform duration-200",
              activeTab === item.id ? "scale-110 opacity-100" : "opacity-60 group-hover:opacity-100 group-hover:scale-110"
            )} />
            <span className="text-[13px]">{item.label}</span>
            {item.id === 'leaves' && (
              <span className="mr-auto bg-red-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold">3</span>
            )}
          </button>
        ))}
      </nav>
      
      <div className="p-4 border-t border-slate-700 bg-slate-900/50 space-y-1">
        <div 
          onClick={() => setActiveTab('profile')}
          className={cn(
            "flex items-center gap-3 p-2 mb-2 cursor-pointer hover:bg-slate-800 rounded-xl transition-colors",
            activeTab === 'profile' && "bg-slate-800"
          )}
        >
          <div className="w-8 h-8 rounded-full bg-slate-500 border-2 border-[#0EA5E9] overflow-hidden">
             <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${userRole === 'Employee' ? 'Employee' : 'Hossam'}`} alt="User" />
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-bold truncate">{userRole === 'Employee' ? 'الموظف المثالي' : 'حسام الورداني'}</p>
            <p className="text-[10px] text-slate-400">{userRole}</p>
          </div>
        </div>
        {userRole !== 'Employee' && (
          <button 
            onClick={() => setActiveTab('settings')}
            className={cn(
              "w-full flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-xs",
              activeTab === 'settings' ? "bg-slate-800 text-white font-bold" : "text-slate-400 hover:bg-slate-800 hover:text-white"
            )}
          >
            <Settings size={14} />
            <span>الإعدادات</span>
          </button>
        )}
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-red-400 hover:bg-red-500/10 transition-all text-xs"
        >
          <LogOut size={14} />
          <span>تسجيل الخروج</span>
        </button>
      </div>
    </aside>
  );
}
