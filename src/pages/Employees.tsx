import { UserPlus, Filter, MoreVertical, Search, Mail, Phone, ExternalLink } from 'lucide-react';
import { cn } from '../lib/utils';

const employees = [
  { id: 'H-01', name: 'أحمد علي حسن', role: 'مبرمج أول', dept: 'تكنولوجيا المعلومات', status: 'Active', email: 'ahmed@example.com', phone: '01012345678', joinDate: '2021-05-10' },
  { id: 'H-02', name: 'سارة محمد حسن', role: 'أخصائي تسويق', dept: 'التسويق', status: 'Active', email: 'sara@example.com', phone: '01212345678', joinDate: '2022-01-15' },
  { id: 'H-03', name: 'محمود إبراهيم', role: 'مدير مبيعات', dept: 'المبيعات', status: 'On Leave', email: 'mahmoud@example.com', phone: '01112345678', joinDate: '2020-11-20' },
  { id: 'H-04', name: 'ليلى زكي', role: 'أخصائي HR', dept: 'الموارد البشرية', status: 'Active', email: 'layla@example.com', phone: '01512345678', joinDate: '2023-03-01' },
  { id: 'H-05', name: 'ياسين عمر', role: 'محاسب رواتب', dept: 'المالية', status: 'Active', email: 'yassin@example.com', phone: '01098765432', joinDate: '2021-08-12' },
];

export default function Employees() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">إدارة الموظفين</h2>
          <p className="text-slate-500 text-sm">عرض وإدارة جميع موظفي الشركة بجميع تفاصيلهم.</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-primary text-white px-6 py-3 rounded-xl font-bold transition-all hover:bg-slate-800 shadow-lg shadow-slate-200">
          <UserPlus size={20} />
          <span>إضافة موظف جديد</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="card p-4 flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="البحث عن موظف بالاسم أو الكود..." 
            className="w-full pr-10 pl-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-secondary/20 transition-all text-sm"
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition-all">
            <Filter size={18} />
            <span>تصفية</span>
          </button>
          <select className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition-all bg-white">
            <option>جميع الأقسام</option>
            <option>IT</option>
            <option>Marketing</option>
            <option>Sales</option>
          </select>
        </div>
      </div>

      {/* Employees Table */}
      <div className="card overflow-x-auto">
        <table className="w-full text-right">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">الموظف</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">القسم والمسمى</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">الحالة</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">تاريخ الانضمام</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">التواصل</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">إجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {employees.map((emp) => (
              <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors cursor-pointer group">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold">
                      {emp.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900 group-hover:text-brand-secondary transition-colors">{emp.name}</div>
                      <div className="text-xs text-slate-400">ID: {emp.id}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-slate-900">{emp.role}</div>
                  <div className="text-xs text-slate-500">{emp.dept}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={cn(
                    "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase",
                    emp.status === 'Active' ? "bg-emerald-100 text-emerald-600" : "bg-amber-100 text-amber-600"
                  )}>
                    {emp.status === 'Active' ? 'مداوم' : 'في إجازة'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                  {emp.joinDate}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <button title="إرسال بريد" className="p-1.5 text-slate-400 hover:text-brand-secondary hover:bg-white rounded-lg transition-all shadow-sm">
                      <Mail size={16} />
                    </button>
                    <button title="اتصال" className="p-1.5 text-slate-400 hover:text-emerald-500 hover:bg-white rounded-lg transition-all shadow-sm">
                      <Phone size={16} />
                    </button>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-left">
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 text-slate-400 hover:text-slate-900 rounded-lg">
                      <ExternalLink size={18} />
                    </button>
                    <button className="p-1.5 text-slate-400 hover:text-slate-900 rounded-lg">
                      <MoreVertical size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {/* Pagination placeholder */}
        <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>عرض 10 من أصل 1248 موظف</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-slate-200 rounded-lg hover:bg-slate-50 transition-all">السابق</button>
            <button className="px-3 py-1 bg-brand-primary text-white rounded-lg">1</button>
            <button className="px-3 py-1 border border-slate-200 rounded-lg hover:bg-slate-50 transition-all">2</button>
            <button className="px-3 py-1 border border-slate-200 rounded-lg hover:bg-slate-50 transition-all">التالي</button>
          </div>
        </div>
      </div>
    </div>
  );
}
