import { ShieldCheck, UserPlus, FileText, Monitor, CheckCircle, Clock } from 'lucide-react';
import { cn } from '../lib/utils';

const newHires = [
  { id: 1, name: 'كريم محمود', role: 'Data Scientist', startDate: '2026-05-20', progress: 65, tasks: 12, completed: 8 },
  { id: 2, name: 'هناء سعيد', role: 'Accountant', startDate: '2026-06-01', progress: 20, tasks: 10, completed: 2 },
  { id: 3, name: 'زياد جلال', role: 'QA Engineer', startDate: '2026-05-15', progress: 95, tasks: 15, completed: 14 },
];

export default function Onboarding() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">تجهيز الموظفين الجدد (Onboarding)</h2>
          <p className="text-slate-500 text-sm">متابعة عملية دمج الموظفين الجدد وتوفير احتياجاتهم.</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-primary text-white px-6 py-3 rounded-xl font-bold transition-all hover:bg-slate-800 shadow-lg shadow-slate-200">
          <UserPlus size={20} />
          <span>بدء Onboarding جديد</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-lg font-bold">الموظفون تحت التجهيز</h3>
          <div className="space-y-4">
            {newHires.map((hire) => (
              <div key={hire.id} className="card p-6 flex flex-col sm:flex-row items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-brand-secondary/5 text-brand-secondary flex items-center justify-center font-bold text-xl ring-1 ring-brand-secondary/20 shrink-0">
                  {hire.name.charAt(0)}
                </div>
                <div className="flex-1 space-y-3 w-full">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-900">{hire.name}</h4>
                      <p className="text-xs text-slate-500">{hire.role} • يبدأ في {hire.startDate}</p>
                    </div>
                    <span className="text-xs font-bold text-slate-400">{hire.completed}/{hire.tasks} مهمة</span>
                  </div>
                  <div className="relative h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="absolute inset-y-0 right-0 bg-brand-secondary transition-all duration-1000" 
                      style={{ width: `${hire.progress}%` }}
                    ></div>
                  </div>
                </div>
                <button className="px-4 py-2 text-xs font-bold text-brand-primary border border-brand-primary/20 rounded-lg hover:bg-brand-secondary/5 transition-all shrink-0">
                  عرض القائمة
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-lg font-bold">قائمة المهام القياسية</h3>
          <div className="card p-6 space-y-4">
            {[
              { icon: FileText, label: 'توقيع العقد الرسمي', color: 'text-blue-500' },
              { icon: Monitor, label: 'تجهيز اللابتوب والحسابات', color: 'text-purple-500' },
              { icon: ShieldCheck, label: 'التدريب على سياسات الشركة', color: 'text-emerald-500' },
              { icon: CheckCircle, label: 'التعريف بالفريق المباشر', color: 'text-orange-500' },
              { icon: Clock, label: 'مراجعة أول 30 يوم', color: 'text-pink-500' },
            ].map((task, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl border border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer">
                <task.icon size={18} className={task.color} />
                <span className="text-sm font-medium text-slate-600">{task.label}</span>
              </div>
            ))}
            <button className="w-full mt-4 py-2 text-xs font-bold text-slate-400 border-t border-slate-100">
              تعديل القائمة القياسية
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
