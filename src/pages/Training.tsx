import { GraduationCap, Clock, CheckCircle, Plus, BookOpen, Users, Star } from 'lucide-react';
import { cn } from '../lib/utils';

const courses = [
  { id: 1, title: 'القيادة الفعالة للمديرين الجدد', instructor: 'د. خالد سليم', duration: '12 ساعة', status: 'جاري', progress: 45, students: 12 },
  { id: 2, title: 'دورة الأمن السيبراني للموظفين', instructor: 'م. سارة أحمد', duration: '4 ساعات', status: 'مكتمل', progress: 100, students: 450 },
  { id: 3, title: 'إدارة الوقت والإنتاجية', instructor: 'أ. محمود حمدي', duration: '6 ساعات', status: 'مخطط له', progress: 0, students: 85 },
];

export default function Training() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">التدريب والتطوير (L&D)</h2>
          <p className="text-slate-500 text-sm">رفع كفاءة الموظفين من خلال البرامج التدريبية المتخصصة.</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-primary text-white px-6 py-3 rounded-xl font-bold transition-all hover:bg-slate-800 shadow-lg shadow-slate-200">
          <Plus size={20} />
          <span>إضافة دورة تدريبية</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-blue-100 text-blue-600">
            <BookOpen size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-xs font-bold">دورات نشطة</p>
            <h3 className="text-xl font-bold uppercase tracking-wider">8 دورات</h3>
          </div>
        </div>
        <div className="card p-6 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-100 text-emerald-600">
            <CheckCircle size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-xs font-bold">مهارات مكتسبة</p>
            <h3 className="text-xl font-bold uppercase tracking-wider">124 مهارة</h3>
          </div>
        </div>
        <div className="card p-6 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-purple-100 text-purple-600">
            <Star size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-xs font-bold">متوسط التقييم</p>
            <h3 className="text-xl font-bold uppercase tracking-wider">4.8 / 5</h3>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold">الدورات التدريبية الحالية</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {courses.map((course) => (
            <div key={course.id} className="card p-6 group hover:border-brand-secondary transition-all">
              <div className="flex items-start justify-between">
                <div className="flex gap-4">
                  <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-brand-secondary transition-colors">
                    <GraduationCap size={32} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 leading-tight">{course.title}</h4>
                    <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
                      <Users size={14} /> المدرب: {course.instructor}
                    </p>
                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                      <Clock size={14} /> المدة: {course.duration}
                    </p>
                  </div>
                </div>
                <span className={cn(
                  "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase whitespace-nowrap",
                  course.status === 'جاري' ? "bg-blue-100 text-blue-600" : 
                  course.status === 'مكتمل' ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-500"
                )}>
                  {course.status}
                </span>
              </div>
              
              <div className="mt-8 space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-400">نسبة الإنجاز</span>
                  <span className="text-slate-900">{course.progress}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden shadow-inner">
                  <div 
                    className="h-full bg-brand-secondary transition-all duration-1000" 
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between text-xs text-slate-400">
                <span>{course.students} موظف مسجل</span>
                <button className="text-brand-primary font-bold hover:underline">عرض تفاصيل الدورة</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
