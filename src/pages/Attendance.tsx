import { Calendar, Clock, MapPin, CheckCircle, XCircle, AlertCircle, Fingerprint, QrCode } from 'lucide-react';
import { cn } from '../lib/utils';

const attendanceLogs = [
  { id: 1, name: 'أحمد علي حسن', time: '08:45 AM', type: 'Check-In', status: 'On Time', method: 'Fingerprint' },
  { id: 2, name: 'سارة محمد حسن', time: '09:15 AM', type: 'Check-In', status: 'Late', method: 'QR Code' },
  { id: 3, name: 'محمود إبراهيم', time: '08:30 AM', type: 'Check-In', status: 'On Time', method: 'Manual' },
  { id: 4, name: 'ليلى زكي', time: '05:00 PM', type: 'Check-Out', status: 'Normal', method: 'Automatic' },
  { id: 5, name: 'ياسين عمر', time: '04:30 PM', type: 'Check-Out', status: 'Early', method: 'Fingerprint' },
];

export default function Attendance() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">الحضور والانصراف</h2>
          <p className="text-slate-500 text-sm">متابعة سجلات الحضور والانصراف اللحظية للموظفين.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 bg-emerald-500 text-white px-6 py-3 rounded-xl font-bold transition-all hover:bg-emerald-600 shadow-lg shadow-emerald-100">
            <Fingerprint size={20} />
            <span>تسجيل حضور</span>
          </button>
          <button className="flex items-center gap-2 bg-brand-primary text-white px-6 py-3 rounded-xl font-bold transition-all hover:bg-slate-800 shadow-lg shadow-slate-100">
            <QrCode size={20} />
            <span>QR Code</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Real-time Feed */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold">آخر عمليات التسجيل</h3>
              <div className="flex gap-2">
                <span className="flex items-center gap-1 text-xs text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded-md">
                  <CheckCircle size={12} /> 1100 حاضر
                </span>
                <span className="flex items-center gap-1 text-xs text-amber-600 font-bold bg-amber-50 px-2 py-1 rounded-md">
                  <AlertCircle size={12} /> 45 متأخر
                </span>
              </div>
            </div>
            
            <div className="space-y-4">
              {attendanceLogs.map((log) => (
                <div key={log.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "p-3 rounded-xl",
                      log.type === 'Check-In' ? "bg-emerald-100 text-emerald-600" : "bg-blue-100 text-blue-600"
                    )}>
                      {log.type === 'Check-In' ? <CheckCircle size={20} /> : <Clock size={20} />}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{log.name}</p>
                      <p className="text-xs text-slate-500">{log.type} عبر {log.method}</p>
                    </div>
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-brand-primary">{log.time}</p>
                    <span className={cn(
                      "text-[10px] font-bold uppercase",
                      log.status === 'On Time' || log.status === 'Normal' ? "text-emerald-500" : "text-amber-500"
                    )}>
                      {log.status === 'On Time' ? 'في الموعد' : log.status === 'Late' ? 'متأخر' : log.status === 'Early' ? 'مغادرة مبكرة' : 'انصراف طبيعي'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="w-full mt-6 py-3 text-sm font-bold text-slate-500 hover:text-brand-primary transition-colors border-t border-slate-100">
              عرض جميع السجلات
            </button>
          </div>
        </div>

        {/* Action Panel */}
        <div className="space-y-6">
          <div className="card p-6 bg-brand-primary text-white">
            <h3 className="text-lg font-bold mb-4">نشاط المكاتب</h3>
            <div className="space-y-4">
              {[
                { name: 'المقر الرئيسي - القاهرة', active: 850, capacity: 1000 },
                { name: 'فرع الإسكندرية', active: 220, capacity: 300 },
                { name: 'العمل عن بعد', active: 178, capacity: 200 },
              ].map((office, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300">{office.name}</span>
                    <span className="font-bold">{office.active} / {office.capacity}</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-brand-accent transition-all duration-1000" 
                      style={{ width: `${(office.active / office.capacity) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <MapPin size={20} className="text-red-500" />
              تتبع جغرافي
            </h3>
            <div className="aspect-square bg-slate-100 rounded-xl flex flex-col items-center justify-center text-center p-4">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg mb-4 text-emerald-500">
                <CheckCircle size={32} />
              </div>
              <p className="text-sm font-bold text-slate-900">نطاق العمل آمن</p>
              <p className="text-xs text-slate-500 mt-1">يتم تسجيل الحضور فقط من المواقع المعتمدة للشركة.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
