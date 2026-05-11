import { TrendingUp, Target, UserCheck, Star, Plus, Download } from 'lucide-react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip } from 'recharts';
import { cn } from '../lib/utils';

const performanceData = [
  { subject: 'الإنتاجية', A: 120, fullMark: 150 },
  { subject: 'التعاون', A: 98, fullMark: 150 },
  { subject: 'الالتزام', A: 86, fullMark: 150 },
  { subject: 'الابتكار', A: 99, fullMark: 150 },
  { subject: 'التعلم', A: 115, fullMark: 150 },
];

export default function Performance() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">تقييم الأداء (Performance)</h2>
          <p className="text-slate-500 text-sm">متابعة مؤشرات الأداء الرئيسي (KPIs) وتحقيق الأهداف.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 border border-slate-200 bg-white text-slate-700 px-6 py-3 rounded-xl font-bold transition-all hover:bg-slate-50">
            <Plus size={20} />
            <span>بدء دورة تقييم</span>
          </button>
          <button className="flex items-center gap-2 bg-brand-primary text-white px-6 py-3 rounded-xl font-bold transition-all hover:bg-slate-800 shadow-lg">
            <Download size={20} />
            <span>تصدير التقارير</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card p-8">
          <h3 className="text-lg font-bold mb-6">معدل الأداء العام للشركة</h3>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={performanceData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 150]} />
                <Radar
                  name="معدل الأداء"
                  dataKey="A"
                  stroke="#0284c7"
                  fill="#0284c7"
                  fillOpacity={0.6}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="text-base font-bold mb-4">الأهداف الاستراتيجية للربع</h3>
            <div className="space-y-6">
              {[
                { title: 'زيادة الإنتاجية بنسبة 15%', progress: 65, color: 'bg-blue-500' },
                { title: 'تحسين معدل دوران الموظفين', progress: 40, color: 'bg-emerald-500' },
                { title: 'توسيع نطاق التدريب الرقمي', progress: 85, color: 'bg-purple-500' },
              ].map((goal, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-xs font-bold uppercase">
                    <span className="text-slate-600">{goal.title}</span>
                    <span className="text-slate-400">{goal.progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className={cn("h-full transition-all duration-1000", goal.color)} style={{ width: `${goal.progress}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-base font-bold mb-4">أعلى الموظفين أداءً</h3>
            <div className="space-y-4">
              {[
                { name: 'ياسر الخولي', role: 'IT Support', rating: 4.9 },
                { name: 'نورا سعيد', role: 'HR Specialist', rating: 4.8 },
                { name: 'خالد جلال', role: 'UX Designer', rating: 4.7 },
              ].map((top, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-brand-secondary/10 flex items-center justify-center text-brand-secondary font-bold text-xs capitalize">
                      {top.role.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold">{top.name}</p>
                      <p className="text-[10px] text-slate-400">{top.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star size={14} fill="currentColor" />
                    <span className="text-xs font-bold">{top.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
