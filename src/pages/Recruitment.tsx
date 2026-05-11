import { Search, Plus, MapPin, Calendar, Users, ChevronRight, Briefcase } from 'lucide-react';

const jobs = [
  { id: 1, title: 'مبرمج واجهة أمامية (React)', dept: 'تكنولوجيا المعلومات', type: 'دوام كامل', location: 'القاهرة / هجين', applicants: 124, status: 'Open' },
  { id: 2, title: 'مدير تسويق رقمي', dept: 'التسويق', type: 'دوام كامل', location: 'القاهرة', applicants: 85, status: 'Open' },
  { id: 3, title: 'محاسب مالي', dept: 'المالية', type: 'دوام كامل', location: 'القاهرة', applicants: 42, status: 'Closed' },
  { id: 4, title: 'مصمم جرافيك (Creative)', dept: 'الفريق الإبداعي', type: 'عقد', location: 'عن بعد', applicants: 210, status: 'Open' },
];

export default function Recruitment() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">نظام التوظيف (Recruitment)</h2>
          <p className="text-slate-500 text-sm">إدارة الوظائف الشاغرة، متابعة المتقدمين، وجدولة المقابلات.</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-primary text-white px-6 py-3 rounded-xl font-bold transition-all hover:bg-slate-800 shadow-lg shadow-slate-200">
          <Plus size={20} />
          <span>إنشاء وظيفة جديدة</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="card p-4 flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-3">
            <Briefcase size={24} />
          </div>
          <h4 className="text-xl font-bold">12</h4>
          <p className="text-xs text-slate-500">وظيفة مفتوحة</p>
        </div>
        <div className="card p-4 flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-3">
            <Users size={24} />
          </div>
          <h4 className="text-xl font-bold">458</h4>
          <p className="text-xs text-slate-500">إجمالي المتقدمين</p>
        </div>
        <div className="card p-4 flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mb-3">
            <Calendar size={24} />
          </div>
          <h4 className="text-xl font-bold">18</h4>
          <p className="text-xs text-slate-500">مقابلة هذا الأسبوع</p>
        </div>
        <div className="card p-4 flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center mb-3">
            <Plus size={24} />
          </div>
          <h4 className="text-xl font-bold">5</h4>
          <p className="text-xs text-slate-500">عروض عمل مرسلة</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">الوظائف الحالية</h3>
            <button className="text-sm text-brand-secondary font-bold hover:underline">عرض الكل</button>
          </div>
          
          <div className="space-y-4">
            {jobs.map((job) => (
              <div key={job.id} className="card p-6 group hover:border-brand-secondary transition-all">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 group-hover:text-brand-secondary transition-colors">{job.title}</h4>
                    <div className="flex flex-wrap gap-4 mt-2 text-xs text-slate-500">
                      <span className="flex items-center gap-1"><Briefcase size={14} /> {job.dept}</span>
                      <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                    job.status === 'Open' ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'
                  }`}>
                    {job.status === 'Open' ? 'نشطة' : 'مغلقة'}
                  </span>
                </div>
                <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2 space-x-reverse">
                      {[1,2,3].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold">
                          {String.fromCharCode(64 + i)}
                        </div>
                      ))}
                    </div>
                    <span className="text-xs text-slate-500"><span className="font-bold text-slate-900">{job.applicants}</span> متقدم</span>
                  </div>
                  <button className="flex items-center gap-1 text-xs font-bold text-brand-primary group-hover:gap-2 transition-all">
                    عرض المتقدمين <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">المتقدمون الجدد (ATS)</h3>
            <button className="text-sm text-brand-secondary font-bold hover:underline">متابعة الفلترة</button>
          </div>
          
          <div className="card overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-slate-100">
              <div className="relative">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input type="text" placeholder="فلترة المتقدمين..." className="w-full pr-9 pl-4 py-2 bg-white border border-slate-200 rounded-lg text-xs" />
              </div>
            </div>
            <div className="divide-y divide-slate-100">
              {[
                { name: 'ياسر الخولي', job: 'React Developer', score: 92, status: 'Interview' },
                { name: 'نورا سعيد', job: 'Market Manager', score: 85, status: 'Reviewing' },
                { name: 'خالد جلال', job: 'UI Designer', score: 78, status: 'Rejected' },
                { name: 'مريم الصاوي', job: 'React Developer', score: 89, status: 'Interview' },
              ].map((applicant, i) => (
                <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm flex items-center justify-center font-bold text-slate-500">
                      {applicant.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold">{applicant.name}</p>
                      <p className="text-[10px] text-slate-500">{applicant.job}</p>
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-bold text-brand-secondary bg-brand-secondary/5 px-2 py-0.5 rounded border border-brand-secondary/20 mb-1 inline-block">
                      {applicant.score}% Match
                    </div>
                    <p className="text-[10px] text-slate-400">{applicant.status}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full p-4 text-xs font-bold text-slate-500 hover:bg-slate-50 border-t border-slate-100 transition-all">
              عرض المزيد من المرشحين
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
