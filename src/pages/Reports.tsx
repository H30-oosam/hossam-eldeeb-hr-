import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';
import { Download, Filter, TrendingUp, Users, Wallet, Calendar } from 'lucide-react';
import { cn } from '../lib/utils';

const data = [
  { name: 'يناير', attrition: 2, hiring: 5, payroll: 400000 },
  { name: 'فبراير', attrition: 1, hiring: 8, payroll: 420000 },
  { name: 'مارس', attrition: 4, hiring: 12, payroll: 450000 },
  { name: 'أبريل', attrition: 2, hiring: 15, payroll: 480000 },
  { name: 'مايو', attrition: 3, hiring: 10, payroll: 500000 },
];

export default function Reports() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-800">التقارير والتحليلات المتقدمة</h2>
          <p className="text-slate-500 text-xs font-medium">تحليل بيانات الموظفين، الرواتب، ومعدلات الدوران بشكل لحظي.</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary flex items-center gap-2">
            <Filter size={14} /> تصفية البيانات
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Download size={14} /> تصدير PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-8">
          <h3 className="text-sm font-bold text-slate-700 mb-8">نمو القوى العاملة (Hiring vs Attrition)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorHiring" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <Tooltip />
                <Area type="monotone" dataKey="hiring" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorHiring)" name="تعيينات جديدة" />
                <Area type="monotone" dataKey="attrition" stroke="#ef4444" fillOpacity={0} name="استقالات" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-6 bg-slate-900 text-white">
            <h3 className="text-xs font-bold opacity-60 uppercase tracking-widest mb-4">ملخص الرواتب السنوي</h3>
            <div className="space-y-4">
              <div>
                <p className="text-[10px] text-slate-400">إجمالي المدفوعات (YTD)</p>
                <p className="text-xl font-black text-brand-accent">2,250,000 ج.م</p>
              </div>
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-brand-accent" style={{ width: '65%' }}></div>
              </div>
              <p className="text-[10px] text-slate-400">متبقي 35% من الميزانية السنوية</p>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-sm font-bold text-slate-700 mb-4">توزيع الجندر</h3>
            <div className="flex items-center gap-4">
              <div className="flex-1 space-y-2">
                <div className="flex justify-between text-[10px] font-bold">
                  <span>ذكور</span>
                  <span>62%</span>
                </div>
                <div className="h-1.5 w-full bg-blue-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500" style={{ width: '62%' }}></div>
                </div>
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex justify-between text-[10px] font-bold">
                  <span>إناث</span>
                  <span>38%</span>
                </div>
                <div className="h-1.5 w-full bg-pink-100 rounded-full overflow-hidden">
                  <div className="h-full bg-pink-500" style={{ width: '38%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'متوسط البقاء', value: '3.5 سنوات', icon: Users, color: 'text-blue-500' },
          { label: 'كلفة التوظيف', value: '12,400 ج.م', icon: Wallet, color: 'text-emerald-500' },
          { label: 'معدل الرضا', value: '4.2 / 5', icon: TrendingUp, color: 'text-purple-500' },
          { label: 'أيام التدريب', value: '145 يوم', icon: Calendar, color: 'text-orange-500' },
        ].map((item, i) => (
          <div key={i} className="card p-6 flex flex-col items-center text-center group hover:bg-slate-50 transition-colors">
            <div className={cn("p-4 rounded-2xl mb-4 bg-slate-50 group-hover:scale-110 transition-transform", item.color)}>
              <item.icon size={24} />
            </div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{item.label}</p>
            <p className="text-lg font-black text-slate-800 mt-1">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
