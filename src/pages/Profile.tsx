import { User, Mail, Phone, MapPin, Briefcase, Calendar, Shield, CreditCard, Award } from 'lucide-react';

export default function Profile() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="card p-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 bg-slate-900"></div>
        <div className="relative pt-16 flex flex-col items-center sm:items-start sm:flex-row gap-6">
          <div className="w-32 h-32 rounded-3xl bg-white p-1 border-4 border-white shadow-xl">
            <img src="https://api.dicebear.com/7.x/initials/svg?seed=Hossam" alt="Profile" className="w-full h-full rounded-[20px] bg-brand-secondary/10" />
          </div>
          <div className="flex-1 text-center sm:text-right sm:pt-4">
            <h2 className="text-2xl font-black text-slate-800">حسام الورداني</h2>
            <p className="text-brand-secondary font-bold text-sm">Super Admin / CEO</p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-4 mt-4">
              <span className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
                <MapPin size={12} /> القاهرة، مصر
              </span>
              <span className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
                <Briefcase size={12} /> بدأت منذ 5 سنوات
              </span>
            </div>
          </div>
          <button className="btn-primary sm:mt-12 self-center sm:self-start">تعديل الملف الشخصي</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <div className="card p-8 space-y-6">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-4">معلومات الاتصال</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1">
                <p className="text-[10px] text-slate-400 font-bold">البريد الإلكتروني</p>
                <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <Mail size={16} className="text-slate-400" /> hossam@company.com
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-slate-400 font-bold">رقم الهاتف</p>
                <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <Phone size={16} className="text-slate-400" /> +20 123 456 789
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-slate-400 font-bold">تاريخ التعيين</p>
                <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <Calendar size={16} className="text-slate-400" /> 15 مارس 2019
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-slate-400 font-bold">الدور الوظيفي</p>
                <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <Shield size={16} className="text-slate-400" /> مدير نظام (فريق الإدارة)
                </div>
              </div>
            </div>
          </div>

          <div className="card p-8 space-y-6">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-4">الإنجازات والجوائز</h3>
            <div className="space-y-4">
              {[
                { title: 'موظف العام 2023', date: 'ديسمبر 2023', icon: Award, color: 'text-amber-500' },
                { title: 'إتمام 10 مشاريع تقنية', date: 'أغسطس 2024', icon: Award, color: 'text-blue-500' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 transition-hover hover:border-brand-secondary cursor-default">
                  <div className="flex items-center gap-3">
                    <item.icon size={20} className={item.color} />
                    <div>
                      <p className="text-sm font-bold text-slate-800">{item.title}</p>
                      <p className="text-[10px] text-slate-400">{item.date}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-brand-secondary bg-white px-2 py-1 rounded shadow-sm">عرض الشهادة</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-6 bg-brand-secondary text-white shadow-lg shadow-sky-200">
            <CreditCard className="mb-4 opacity-50" size={32} />
            <h4 className="text-xs font-bold opacity-80 uppercase tracking-wider mb-1">المعلومات المالية</h4>
            <p className="text-[10px] opacity-60 mb-6 font-medium">سيتم دفع الراتب القادم في: 25 مايو 2026</p>
            <div className="space-y-2 border-t border-white/10 pt-4">
              <div className="flex justify-between text-xs font-bold">
                <span>الراتب الأساسي</span>
                <span>45,000 ج.م</span>
              </div>
              <div className="flex justify-between text-xs font-bold">
                <span>بدلات وبدلات</span>
                <span>5,000 ج.م</span>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-sm font-bold text-slate-700 mb-4">الأرصدة الحالية</h3>
            <div className="space-y-4 text-xs">
              <div className="flex justify-between items-center bg-slate-50 p-2 rounded">
                <span className="text-slate-500 font-bold">إجازات سنوية متبقية</span>
                <span className="text-brand-secondary font-black">22 يوم</span>
              </div>
              <div className="flex justify-between items-center bg-slate-50 p-2 rounded">
                <span className="text-slate-500 font-bold">إجازات عارضة</span>
                <span className="text-emerald-500 font-black">4 أيام</span>
              </div>
              <div className="flex justify-between items-center bg-slate-50 p-2 rounded">
                <span className="text-slate-500 font-bold">ساعات التأخير</span>
                <span className="text-red-500 font-black">0.5 ساعة</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
