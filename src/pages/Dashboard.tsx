import React from 'react';
import { 
  Users, 
  GraduationCap, 
  Calendar, 
  Bell, 
  Download, 
  ArrowUpRight, 
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { SocialShare } from '../components/SocialShare';

export const Dashboard: React.FC = () => {
  const stats = [
    { label: 'Total Students', value: '1,248', icon: Users, color: 'bg-blue-500', trend: '+12%' },
    { label: 'Upcoming Exams', value: '12', icon: GraduationCap, color: 'bg-emerald-500', trend: 'Next: Math' },
    { label: 'Attendance Rate', value: '94.2%', icon: CheckCircle2, color: 'bg-amber-500', trend: '+0.5%' },
    { label: 'Announcements', value: '5', icon: Bell, color: 'bg-indigo-500', trend: '2 New' },
  ];

  const handleDownloadReport = () => {
    const reportContent = "SchoolHub Academic Report - March 2026\n\nTotal Students: 1,248\nAttendance: 94.2%\nExams Scheduled: 12\n\nGenerated on: " + new Date().toLocaleString();
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'school_report_march_2026.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard Overview</h2>
          <p className="text-slate-500 mt-1">Welcome back, Administrator. Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-4">
          <SocialShare 
            url={window.location.href} 
            title="Check out our school's performance on SchoolHub!" 
          />
          <button 
            onClick={handleDownloadReport}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-500 text-white rounded-xl font-medium hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20 active:scale-95"
          >
            <Download size={20} />
            <span>Download Report</span>
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
            <div className="flex justify-between items-start">
              <div className={`${stat.color} p-3 rounded-xl text-white group-hover:scale-110 transition-transform`}>
                <stat.icon size={24} />
              </div>
              <span className="text-xs font-semibold px-2 py-1 bg-slate-50 text-slate-500 rounded-lg flex items-center gap-1">
                {stat.trend} <ArrowUpRight size={12} />
              </span>
            </div>
            <div className="mt-4">
              <h3 className="text-slate-500 text-sm font-medium">{stat.label}</h3>
              <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Announcements */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex justify-between items-center">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <Bell size={20} className="text-indigo-500" />
                Recent Announcements
              </h3>
              <button className="text-sm text-indigo-500 font-medium hover:underline">View All</button>
            </div>
            <div className="divide-y divide-slate-50">
              {[
                { title: 'Final Exam Schedule Published', date: '2 hours ago', category: 'Academic', color: 'text-blue-500 bg-blue-50' },
                { title: 'Annual Sports Day Registration', date: '5 hours ago', category: 'Event', color: 'text-emerald-500 bg-emerald-50' },
                { title: 'Maintenance Notice: Library Closed', date: '1 day ago', category: 'Urgent', color: 'text-amber-500 bg-amber-50' },
              ].map((ann, i) => (
                <div key={i} className="p-6 hover:bg-slate-50 transition-colors cursor-pointer group">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <h4 className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">{ann.title}</h4>
                      <div className="flex items-center gap-3 text-sm text-slate-500">
                        <span className="flex items-center gap-1"><Clock size={14} /> {ann.date}</span>
                        <span className={`px-2 py-0.5 rounded-md text-xs font-bold uppercase tracking-wider ${ann.color}`}>{ann.category}</span>
                      </div>
                    </div>
                    <ArrowUpRight size={18} className="text-slate-300 group-hover:text-indigo-500 transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Exams Table */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-50">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <GraduationCap size={20} className="text-emerald-500" />
                Upcoming Exams
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Subject</th>
                    <th className="px-6 py-4">Class</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {[
                    { subject: 'Mathematics', class: 'Grade 10-A', date: 'Mar 20, 2026', status: 'Scheduled' },
                    { subject: 'Physics', class: 'Grade 12-B', date: 'Mar 22, 2026', status: 'Scheduled' },
                    { subject: 'History', class: 'Grade 9-C', date: 'Mar 25, 2026', status: 'Pending' },
                  ].map((exam, i) => (
                    <tr key={i} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-semibold text-slate-900">{exam.subject}</td>
                      <td className="px-6 py-4 text-slate-600">{exam.class}</td>
                      <td className="px-6 py-4 text-slate-600">{exam.date}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-lg text-xs font-bold ${
                          exam.status === 'Scheduled' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                        }`}>
                          {exam.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-8">
          {/* Today's Schedule */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="font-bold text-lg flex items-center gap-2 mb-6">
              <Calendar size={20} className="text-blue-500" />
              Today's Schedule
            </h3>
            <div className="space-y-4">
              {[
                { time: '08:00 AM', subject: 'Mathematics', room: 'Room 101', teacher: 'Dr. Smith' },
                { time: '10:30 AM', subject: 'Physics Lab', room: 'Lab 2', teacher: 'Prof. Jones' },
                { time: '01:00 PM', subject: 'English Lit', room: 'Room 204', teacher: 'Ms. Davis' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                  <div className="text-xs font-bold text-slate-400 w-16 pt-1">{item.time}</div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-900 text-sm">{item.subject}</h4>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span>{item.room}</span>
                      <span>•</span>
                      <span>{item.teacher}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-3 border border-slate-100 rounded-xl text-sm font-bold text-slate-500 hover:bg-slate-50 transition-all">
              Full Timetable
            </button>
          </div>

          {/* Quick Actions */}
          <div className="bg-slate-900 p-6 rounded-2xl text-white shadow-xl shadow-slate-900/20">
            <h3 className="font-bold text-lg flex items-center gap-2 mb-6">
              <TrendingUp size={20} className="text-emerald-400" />
              Quick Actions
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Add Student', icon: Users },
                { label: 'Post Notice', icon: Bell },
                { label: 'Mark Attendance', icon: CheckCircle2 },
                { label: 'New Exam', icon: GraduationCap },
              ].map((action, i) => (
                <button key={i} className="flex flex-col items-center gap-2 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all border border-white/5">
                  <action.icon size={20} className="text-emerald-400" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">{action.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
