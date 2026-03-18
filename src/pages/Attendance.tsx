import React, { useState } from 'react';
import { 
  ClipboardCheck, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  AlertCircle, 
  Download, 
  Search, 
  Filter, 
  MoreVertical,
  Calendar
} from 'lucide-react';
import { SocialShare } from '../components/SocialShare';

const MOCK_ATTENDANCE = [
  { id: '1', name: 'Alice Johnson', grade: '10-A', status: 'Present', time: '08:05 AM' },
  { id: '2', name: 'Bob Smith', grade: '12-B', status: 'Absent', time: '-' },
  { id: '3', name: 'Charlie Brown', grade: '9-C', status: 'Late', time: '08:45 AM' },
  { id: '4', name: 'Diana Prince', grade: '11-A', status: 'Present', time: '07:55 AM' },
  { id: '5', name: 'Ethan Hunt', grade: '10-B', status: 'Present', time: '08:10 AM' },
];

export const AttendancePage: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const handleDownloadReport = () => {
    const content = `SchoolHub Attendance Report - ${selectedDate}\n\n` + 
      MOCK_ATTENDANCE.map(a => `${a.name} (${a.grade}): ${a.status} - ${a.time}`).join('\n') + 
      "\n\nGenerated on: " + new Date().toLocaleString();
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `attendance_report_${selectedDate}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Attendance Tracking</h2>
          <p className="text-slate-500 mt-1">Record daily attendance, track punctuality, and generate reports.</p>
        </div>
        <div className="flex items-center gap-4">
          <SocialShare url={window.location.href} title="Our daily attendance report is ready on SchoolHub!" />
          <button 
            onClick={handleDownloadReport}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-medium hover:bg-slate-50 transition-all shadow-sm active:scale-95"
          >
            <Download size={20} />
            <span>Export Report</span>
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-emerald-500 text-white rounded-xl font-medium hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20 active:scale-95">
            <ClipboardCheck size={20} />
            <span>Mark Attendance</span>
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row gap-4 justify-between items-center">
              <div className="flex items-center gap-4 w-full md:w-auto">
                <div className="relative flex-1 md:w-64">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="date" 
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                  />
                </div>
                <button className="p-3 bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100 transition-all">
                  <Filter size={18} />
                </button>
              </div>
              <div className="relative w-full md:w-96">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Search students..."
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Student</th>
                    <th className="px-6 py-4">Grade</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Check-in Time</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {MOCK_ATTENDANCE.map((att) => (
                    <tr key={att.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold">
                            {att.name.charAt(0)}
                          </div>
                          <div className="font-bold text-slate-900">{att.name}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-600 font-medium">{att.grade}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 w-fit ${
                          att.status === 'Present' ? 'bg-emerald-100 text-emerald-600' : 
                          att.status === 'Absent' ? 'bg-rose-100 text-rose-600' : 
                          'bg-amber-100 text-amber-600'
                        }`}>
                          {att.status === 'Present' && <CheckCircle2 size={14} />}
                          {att.status === 'Absent' && <XCircle size={14} />}
                          {att.status === 'Late' && <Clock size={14} />}
                          {att.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-600 font-medium">{att.time}</td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-2 text-slate-400 hover:text-slate-900 rounded-lg transition-all">
                          <MoreVertical size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="font-bold text-lg flex items-center gap-2 mb-6">
              <AlertCircle size={20} className="text-blue-500" />
              Today's Summary
            </h3>
            <div className="space-y-4">
              {[
                { label: 'Present', value: '1,180', color: 'text-emerald-500 bg-emerald-50' },
                { label: 'Absent', value: '42', color: 'text-rose-500 bg-rose-50' },
                { label: 'Late', value: '26', color: 'text-amber-500 bg-amber-50' },
                { label: 'Excused', value: '0', color: 'text-slate-500 bg-slate-50' },
              ].map((stat, i) => (
                <div key={i} className="flex justify-between items-center p-4 rounded-xl border border-slate-50">
                  <span className="text-sm font-medium text-slate-600">{stat.label}</span>
                  <span className={`px-3 py-1 rounded-lg text-xs font-bold ${stat.color}`}>
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl text-white shadow-xl shadow-slate-900/20">
            <h3 className="font-bold text-lg flex items-center gap-2 mb-4">
              <Clock size={20} className="text-emerald-400" />
              Attendance Alerts
            </h3>
            <p className="text-slate-400 text-xs mb-6">3 students have been absent for more than 3 consecutive days. Review their cases.</p>
            <button className="w-full py-3 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600 transition-all active:scale-95">
              Review Alerts
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
