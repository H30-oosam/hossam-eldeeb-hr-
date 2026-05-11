import { Users, UserCheck, Clock, Briefcase } from 'lucide-react';
import { cn } from '../lib/utils';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const stats = [
  { label: 'إجمالي الموظفين', value: '1,248', icon: Users, color: 'bg-blue-500', trend: '+12%' },
  { label: 'الحاضرون اليوم', value: '1,120', icon: UserCheck, color: 'bg-emerald-500', trend: '90%' },
  { label: 'طلبات الإجازة', value: '42', icon: Clock, color: 'bg-orange-500', trend: 'تنتظر الموافقة' },
  { label: 'وظائف شاغرة', value: '15', icon: Briefcase, color: 'bg-purple-500', trend: 'جاري التوظيف' },
];

const attendanceData = [
  { name: 'الأحد', present: 1100, late: 50 },
  { name: 'الاثنين', present: 1120, late: 30 },
  { name: 'الثلاثاء', present: 1080, late: 45 },
  { name: 'الأربعاء', present: 1150, late: 20 },
  { name: 'الخميس', present: 1050, late: 60 },
];

const departmentData = [
  { name: 'تكنولوجيا المعلومات', value: 400 },
  { name: 'المبيعات', value: 300 },
  { name: 'الموارد البشرية', value: 100 },
  { name: 'التسويق', value: 200 },
  { name: 'العمليات', value: 248 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

export default function Dashboard() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Page Header */}
      <div className="flex justify-between items-end">
        <div className="space-y-1">
          <h1 className="text-2xl font-black text-slate-800">مرحباً بك مجدداً، حسام 👋</h1>
          <p className="text-xs text-slate-500 font-medium">إليك نظرة سريعة على أداء الشركة ومعدلات الحضور لليوم.</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-primary">+ موظف جديد</button>
          <button className="btn-secondary">تصدير التقارير</button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between group hover:border-brand-secondary transition-colors">
            <div className="space-y-1">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{stat.label}</p>
              <p className="text-2xl font-black tracking-tight">{stat.value}</p>
              <p className={cn("text-[10px] font-bold", i === 1 ? "text-emerald-500" : "text-blue-500")}>
                {stat.trend} {i === 0 && "عن الشهر الماضي"}
              </p>
            </div>
            <div className={cn("w-12 h-12 rounded-full flex items-center justify-center text-xl transition-transform group-hover:scale-110", 
              stat.color === 'bg-blue-500' ? "bg-blue-50 text-blue-500" :
              stat.color === 'bg-emerald-500' ? "bg-emerald-50 text-emerald-500" :
              stat.color === 'bg-orange-500' ? "bg-amber-50 text-amber-500" : "bg-purple-50 text-purple-500"
            )}>
              <stat.icon size={22} />
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attendance Chart */}
        <div className="lg:col-span-2 card flex flex-col">
          <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h3 className="text-sm font-bold text-slate-700">معدل الحضور والانصراف (أسبوعي)</h3>
            <span className="text-[10px] text-blue-600 font-bold cursor-pointer underline">تفاصيل كاملة</span>
          </div>
          <div className="p-6 h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px', textAlign: 'right' }}
                />
                <Bar dataKey="present" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={24} name="حاضر" />
                <Bar dataKey="late" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={24} name="متأخر" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Small Analytics Widget */}
        <div className="flex flex-col gap-4">
          <div className="bg-[#F0F9FF] border border-[#0EA5E9]/20 rounded-xl p-5 flex-1 shadow-sm relative overflow-hidden group">
            <div className="absolute -left-4 -top-4 w-20 h-20 bg-blue-400/10 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl">🤖</span>
              <h3 className="text-sm font-bold text-blue-900">مساعد الذكاء الاصطناعي</h3>
            </div>
            <div className="space-y-4">
              <div className="bg-white/80 p-3 rounded-lg text-[11px] leading-relaxed border border-blue-100 text-blue-800 shadow-sm font-medium">
                بناءً على تحليلات الأسبوع الماضي، يُنصح بفتح باب التوظيف لقسم التقنية نظراً لزيادة ضغط العمل بنسبة 25%.
              </div>
              <div className="flex flex-col gap-2">
                <button className="text-[10px] bg-white border border-blue-200 py-2 px-3 rounded-lg text-blue-700 text-right hover:bg-blue-50 transition-colors font-bold">✨ اقتراح أسئلة مقابلة (مبرمج)</button>
                <button className="text-[10px] bg-white border border-blue-200 py-2 px-3 rounded-lg text-blue-700 text-right hover:bg-blue-50 transition-colors font-bold">📝 صياغة سياسة الإجازات الجديدة</button>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-900 text-white rounded-xl p-5 space-y-4 shadow-xl">
            <h3 className="text-[10px] font-bold opacity-60 uppercase tracking-widest">كفاءة النظام</h3>
            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-bold">
                  <span>كفاءة التوظيف</span>
                  <span>88%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 transition-all duration-1000" style={{ width: '88%' }}></div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-bold">
                  <span>دقة الرواتب</span>
                  <span>100%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 transition-all duration-1000" style={{ width: '100%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
