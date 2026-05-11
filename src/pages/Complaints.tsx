import { MessageSquare, Shield, Eye, MoreHorizontal, Send, Plus } from 'lucide-react';
import { cn } from '../lib/utils';

const complaints = [
  { id: 1, title: 'تحسين جودة الوجبات في الكافيتريا', date: 'منذ ساعتين', status: 'Pending', category: 'General', isAnonymous: true },
  { id: 2, title: 'مشكلة في تكييف الدور الثالث', date: 'أمس', status: 'In Progress', category: 'Maintenance', isAnonymous: false },
  { id: 3, title: 'اقتراح بتوفير حضانة لأبناء الموظفين', date: 'منذ يومين', status: 'Reviewed', category: 'Suggestion', isAnonymous: false },
];

export default function Complaints() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">الشكاوى والاقتراحات</h2>
          <p className="text-slate-500 text-sm">صوت الموظفين: وسيلة آمنة وسرية لإيصال أصوات الموظفين للإدارة.</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-primary text-white px-6 py-3 rounded-xl font-bold transition-all hover:bg-slate-800 shadow-lg shadow-slate-200">
          <Plus size={20} />
          <span>تقديم شكوى أو اقتراح</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-lg font-bold">آخر الرسائل الواردة</h3>
          <div className="space-y-4">
            {complaints.map((c) => (
              <div key={c.id} className="card p-6 group hover:border-brand-secondary transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center whitespace-nowrap",
                      c.category === 'Suggestion' ? "bg-emerald-100 text-emerald-600" :
                      c.category === 'Maintenance' ? "bg-orange-100 text-orange-600" : "bg-blue-100 text-blue-600"
                    )}>
                      {c.category === 'Suggestion' ? '💡' : c.category === 'Maintenance' ? '🔧' : '📝'}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 group-hover:text-brand-secondary transition-colors">{c.title}</h4>
                      <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">{c.date} • {c.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {c.isAnonymous && (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-red-500 bg-red-50 px-2 py-1 rounded">
                        <Shield size={12} /> مجهول
                      </span>
                    )}
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-1 rounded",
                      c.status === 'Pending' ? "bg-slate-100 text-slate-400" :
                      c.status === 'In Progress' ? "bg-blue-100 text-blue-600" : "bg-emerald-100 text-emerald-600"
                    )}>
                      {c.status}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div className="flex gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-100 overflow-hidden border border-white">
                      <img src={`https://api.dicebear.com/7.x/initials/svg?seed=Admin`} alt="admin" />
                    </div>
                    <span className="text-[10px] text-slate-400 self-center">بانتظار رد المسؤول</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 text-slate-400 hover:text-brand-primary transition-colors">
                      <Eye size={18} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-brand-primary transition-colors">
                      <MoreHorizontal size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-8 bg-brand-primary text-white relative overflow-hidden">
            <Shield className="absolute -bottom-4 -left-4 w-32 h-32 text-white/5 rotate-12" />
            <h3 className="text-xl font-bold mb-4">سرية تامة وأمان</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              نحن نؤمن بأن الصدق هو أساس النجاح. جميع الشكاوى التي يتم اختيار "إخفاء الهوية" فيها تصل إلينا مشفرة تماماً ولا يمكن لأي شخص معرفة هوية المرسل.
            </p>
            <button className="mt-8 w-full py-3 bg-brand-accent text-brand-primary font-bold rounded-xl hover:bg-white transition-all shadow-lg">
              اقرأ سياسة الخصوصية
            </button>
          </div>
          
          <div className="card p-6">
            <h3 className="text-lg font-bold mb-4">إحصائيات الشهر</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">شكاوى تم حلها</span>
                <span className="font-bold text-emerald-500">92%</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">متوسط وقت الرد</span>
                <span className="font-bold text-blue-500">4 ساعات</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">اقتراحات مفعلة</span>
                <span className="font-bold text-purple-500">15 اقتراح</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
