import { Settings as SettingsIcon, Bell, Shield, Globe, Terminal, Save, Trash2, UserPlus, ShieldCheck } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Settings() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div>
        <h2 className="text-2xl font-black text-slate-800">إعدادات النظام</h2>
        <p className="text-slate-500 text-xs font-medium">تحكم في تفضيلات النظام، الأمان، والتنبيهات.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-2">
          <button className="w-full flex items-center gap-3 p-3 rounded-lg bg-white border border-slate-200 text-brand-secondary font-bold text-sm shadow-sm transition-all">
            <Globe size={18} /><span>عام</span>
          </button>
          <button className="w-full flex items-center gap-3 p-3 rounded-lg text-slate-500 hover:bg-slate-50 font-bold text-sm transition-all border border-transparent hover:border-slate-100">
            <Bell size={18} /><span>التنبيهات</span>
          </button>
          <button className="w-full flex items-center gap-3 p-3 rounded-lg text-slate-500 hover:bg-slate-50 font-bold text-sm transition-all border border-transparent hover:border-slate-100">
            <Shield size={18} /><span>الأمان والخصوصية</span>
          </button>
          <button className="w-full flex items-center gap-3 p-3 rounded-lg text-slate-500 hover:bg-slate-50 font-bold text-sm transition-all border border-transparent hover:border-slate-100">
            <Terminal size={18} /><span>خيارات المطور</span>
          </button>
        </div>

        <div className="md:col-span-2 space-y-6">
          {/* User Management Section */}
          <div className="card p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold">إدارة المستخدمين والصلاحيات</h3>
              <button className="text-xs font-bold text-brand-secondary bg-sky-50 px-3 py-1.5 rounded-lg hover:bg-sky-100 transition-colors flex items-center gap-1.5">
                <UserPlus size={14} /> إضافة مستخدم
              </button>
            </div>
            
            <div className="space-y-4">
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                يمكنك هنا تحديد من لديه حق الوصول للنظام. الموظفون يحصلون تلقائياً على "وضع المشاهدة" لملفاتهم الشخصية فقط.
              </p>
              
              <div className="space-y-3">
                {[
                  { name: 'حسام الورداني', email: 'admin@company.com', role: 'Super Admin', status: 'Active' },
                  { name: 'أحمد محمود', email: 'ahmed@company.com', role: 'HR Manager', status: 'Active' },
                  { name: 'سارة يوسف', email: 'sara@employee.com', role: 'Employee (View Only)', status: 'Active' },
                ].map((user, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden">
                        <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`} alt={user.name} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-800">{user.name}</p>
                        <p className="text-[10px] text-slate-400">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={cn(
                        "text-[9px] font-bold px-2 py-1 rounded uppercase tracking-wider",
                        user.role.includes('Admin') ? "bg-red-50 text-red-500" : 
                        user.role.includes('Manager') ? "bg-orange-50 text-orange-500" : "bg-blue-50 text-blue-500"
                      )}>
                        {user.role}
                      </span>
                      <button className="text-slate-300 hover:text-slate-600">
                        <SettingsIcon size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card p-8 space-y-6">
            <h3 className="text-lg font-bold border-b border-slate-100 pb-4">الإعدادات العامة</h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-600">اسم الشركة</label>
                <input type="text" className="input-field" defaultValue="HossamELwardany Enterprises" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600">العملة الأساسية</label>
                  <select className="input-field">
                    <option>جنيه مصري (EGP)</option>
                    <option>دولار أمريكي (USD)</option>
                    <option>ريال سعودي (SAR)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600">اللغة الافتراضية</label>
                  <select className="input-field">
                    <option>العربية</option>
                    <option>English</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div>
                  <p className="text-sm font-bold text-slate-900">الذكاء الاصطناعي (Gemini)</p>
                  <p className="text-[10px] text-slate-500">تفعيل المساعد الذكي لتقديم اقتراحات التوظيف والتقييم.</p>
                </div>
                <div className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-secondary"></div>
                </div>
              </div>
            </div>

            <div className="pt-6 flex justify-end gap-3 border-t border-slate-100">
              <button className="btn-secondary">إلغاء</button>
              <button className="btn-primary flex items-center gap-2">
                <Save size={16} /> حفظ التغييرات
              </button>
            </div>
          </div>

          <div className="card p-6 border-red-100 bg-red-50/30">
            <h3 className="text-sm font-bold text-red-600 mb-2">منطقة الخطر</h3>
            <p className="text-xs text-slate-500 mb-4">هذه الإجراءات لا يمكن التراجع عنها. يرجى الحذر.</p>
            <button className="flex items-center gap-2 text-xs font-bold text-red-600 border border-red-200 px-4 py-2 rounded-lg bg-white hover:bg-red-50 transition-colors">
              <Trash2 size={14} /> حذف جميع بيانات النظام
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
