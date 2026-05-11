import { FileText, Check, X, Clock, Calendar, Plus } from 'lucide-react';
import { cn } from '../lib/utils';

const leaveRequests = [
  { id: 1, name: 'أحمد علي حسن', type: 'إجازة سنوية', duration: '5 أيام', start: '2026-05-15', status: 'Pending' },
  { id: 2, name: 'سارة محمد حسن', type: 'إجازة مرضية', duration: 'يوم واحد', start: '2026-05-11', status: 'Approved' },
  { id: 3, name: 'محمود إبراهيم', type: 'إجازة اعتيادية', duration: '3 أيام', start: '2026-05-20', status: 'Rejected' },
];

export default function Leaves() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">إدارة الإجازات (Leaves)</h2>
          <p className="text-slate-500 text-sm">مراجعة طلبات الإجازات والأرصدة المتبقية لكل موظف.</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-primary text-white px-6 py-3 rounded-xl font-bold transition-all hover:bg-slate-800 shadow-lg shadow-slate-200">
          <Plus size={20} />
          <span>طلب إجازة جديد</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'رصيد إجازاتي السنوية', value: '22 يوم', color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'إجازات تم استخدامها', value: '8 أيام', color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'طلبات تحت المراجعة', value: '3 طلبات', color: 'text-orange-600', bg: 'bg-orange-50' },
          { label: 'إجمالي غيابات الشهر', value: '12 غياب', color: 'text-red-600', bg: 'bg-red-50' },
        ].map((box, i) => (
          <div key={i} className={cn("card p-6", box.bg)}>
            <p className="text-xs font-bold text-slate-500 uppercase">{box.label}</p>
            <h3 className={cn("text-2xl font-black mt-2", box.color)}>{box.value}</h3>
          </div>
        ))}
      </div>

      <div className="card overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-white">
          <h3 className="text-lg font-bold">طلبات الإجازة الأخيرة</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                <th className="px-6 py-4">الموظف</th>
                <th className="px-6 py-4">نوع الإجازة</th>
                <th className="px-6 py-4">المدة</th>
                <th className="px-6 py-4">تاريخ البدء</th>
                <th className="px-6 py-4">الحالة</th>
                <th className="px-6 py-4">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {leaveRequests.map((req) => (
                <tr key={req.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-900">{req.name}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{req.type}</td>
                  <td className="px-6 py-4 text-sm font-medium">{req.duration}</td>
                  <td className="px-6 py-4 text-sm flex items-center gap-2 text-slate-400">
                    <Calendar size={14} /> {req.start}
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase",
                      req.status === 'Approved' ? 'bg-emerald-100 text-emerald-600' :
                      req.status === 'Rejected' ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'
                    )}>
                      {req.status === 'Approved' ? 'مقبول' : req.status === 'Rejected' ? 'مرفوض' : 'قيد الانتظار'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-colors">
                        <Check size={16} />
                      </button>
                      <button className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors">
                        <X size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
