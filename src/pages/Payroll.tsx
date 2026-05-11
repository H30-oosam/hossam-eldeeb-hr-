import { Wallet, TrendingUp, Download, PieChart as PieIcon, ArrowUpRight, ArrowDownRight, FileText } from 'lucide-react';
import { formatCurrency } from '../lib/utils';

const payrollRecords = [
  { id: 1, name: 'أحمد علي حسن', base: 15000, bonuses: 2000, deductions: 500, tax: 1500, status: 'Paid' },
  { id: 2, name: 'سارة محمد حسن', base: 12000, bonuses: 1000, deductions: 0, tax: 1200, status: 'Paid' },
  { id: 3, name: 'محمود إبراهيم', base: 25000, bonuses: 0, deductions: 2000, tax: 3500, status: 'Pending' },
  { id: 4, name: 'ليلى زكي', base: 14000, bonuses: 500, deductions: 0, tax: 1400, status: 'Paid' },
  { id: 5, name: 'ياسين عمر', base: 18000, bonuses: 3000, deductions: 1000, tax: 2100, status: 'Draft' },
];

export default function Payroll() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">إدارة الرواتب (Payroll)</h2>
          <p className="text-slate-500 text-sm">مراجعة كشوف المرتبات، الحوافز، والخصومات الشهرية.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 border border-slate-200 bg-white text-slate-700 px-6 py-3 rounded-xl font-bold transition-all hover:bg-slate-50">
            <Download size={20} />
            <span>تصدير Excel</span>
          </button>
          <button className="flex items-center gap-2 bg-brand-secondary text-white px-6 py-3 rounded-xl font-bold transition-all hover:bg-sky-600 shadow-lg shadow-sky-100">
            <Wallet size={20} />
            <span>معالجة الرواتب</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6 border-r-4 border-r-blue-500">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">إجمالي الرواتب هذا الشهر</p>
            <TrendingUp size={18} className="text-emerald-500" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mt-2">{formatCurrency(4850000)}</h3>
          <div className="flex items-center gap-1 mt-2 text-xs text-emerald-600 font-bold">
            <ArrowUpRight size={14} /> <span>+4.2% عن الشهر الماضي</span>
          </div>
        </div>
        
        <div className="card p-6 border-r-4 border-r-emerald-500">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">إجمالي المكافآت</p>
            <ArrowUpRight size={18} className="text-emerald-500" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mt-2">{formatCurrency(120000)}</h3>
          <p className="text-xs text-slate-400 mt-2">شاملة العمولات والمكافآت السنوية</p>
        </div>

        <div className="card p-6 border-r-4 border-r-red-500">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">إجمالي الخصومات والضرائب</p>
            <ArrowDownRight size={18} className="text-red-500" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mt-2">{formatCurrency(650000)}</h3>
          <p className="text-xs text-slate-400 mt-2">تشمل التأمينات وضرائب كسب العمل</p>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-bold">كشف مرتبات شهر مايو 2026</h3>
          <div className="flex gap-2">
            <select className="bg-slate-50 border-none text-xs font-bold rounded-lg px-3 py-2 ring-1 ring-slate-200">
              <option>جميع الموظفين</option>
              <option>نشطون</option>
              <option>غير نشطين</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold tracking-wider">
              <tr>
                <th className="px-6 py-4">الموظف</th>
                <th className="px-6 py-4">المرتب الأساسي</th>
                <th className="px-6 py-4">الحوافز</th>
                <th className="px-6 py-4">الخصومات</th>
                <th className="px-6 py-4">الضرائب</th>
                <th className="px-6 py-4">صافي الراتب</th>
                <th className="px-6 py-4">الحالة</th>
                <th className="px-6 py-4">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 italic font-medium">
              {payrollRecords.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap not-italic font-bold text-slate-900">{p.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{formatCurrency(p.base)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-emerald-600">+{formatCurrency(p.bonuses)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-red-500">-{formatCurrency(p.deductions)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-400">{formatCurrency(p.tax)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-brand-secondary">
                    {formatCurrency(p.base + p.bonuses - p.deductions - p.tax)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                      p.status === 'Paid' ? 'bg-emerald-100 text-emerald-600' : 
                      p.status === 'Pending' ? 'bg-orange-100 text-orange-600' : 'bg-slate-200 text-slate-600'
                    }`}>
                      {p.status === 'Paid' ? 'مدفوع' : p.status === 'Pending' ? 'يرجى المراجعة' : 'مسودة'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button className="flex items-center gap-1 text-xs text-brand-secondary font-bold hover:underline">
                      <FileText size={14} />
                      تحميل القسيمة
                    </button>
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
