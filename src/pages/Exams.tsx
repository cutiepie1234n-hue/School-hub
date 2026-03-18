import React, { useState } from 'react';
import { 
  GraduationCap, 
  Plus, 
  Calendar, 
  Clock, 
  BookOpen, 
  CheckCircle2, 
  AlertCircle,
  Download,
  MoreVertical,
  Search
} from 'lucide-react';
import { Exam } from '../types';
import { SocialShare } from '../components/SocialShare';

const MOCK_EXAMS: Exam[] = [
  { id: '1', title: 'Mathematics Mid-Term', date: '2026-03-20', subject: 'Mathematics', class: 'Grade 10-A' },
  { id: '2', title: 'Physics Final', date: '2026-03-22', subject: 'Physics', class: 'Grade 12-B' },
  { id: '3', title: 'History Quiz', date: '2026-03-25', subject: 'History', class: 'Grade 9-C' },
  { id: '4', title: 'English Literature', date: '2026-03-28', subject: 'English', class: 'Grade 11-A' },
  { id: '5', title: 'Chemistry Lab', date: '2026-03-30', subject: 'Chemistry', class: 'Grade 10-B' },
];

export const ExamsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredExams = MOCK_EXAMS.filter(e => 
    e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.class.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDownloadSchedule = () => {
    const content = "SchoolHub Exam Schedule - March 2026\n\n" + 
      filteredExams.map(e => `${e.date}: ${e.title} (${e.subject}) - ${e.class}`).join('\n') + 
      "\n\nGenerated on: " + new Date().toLocaleString();
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'exam_schedule.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Exam Management</h2>
          <p className="text-slate-500 mt-1">Schedule exams, manage subjects, and publish results.</p>
        </div>
        <div className="flex items-center gap-4">
          <SocialShare url={window.location.href} title="Our upcoming exam schedule is live on SchoolHub!" />
          <button 
            onClick={handleDownloadSchedule}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-medium hover:bg-slate-50 transition-all shadow-sm active:scale-95"
          >
            <Download size={20} />
            <span>Export Schedule</span>
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-emerald-500 text-white rounded-xl font-medium hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20 active:scale-95">
            <Plus size={20} />
            <span>New Exam</span>
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row gap-4 justify-between items-center">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Search exams by title, subject or class..."
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Exam Title</th>
                    <th className="px-6 py-4">Subject</th>
                    <th className="px-6 py-4">Class</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredExams.map((exam) => (
                    <tr key={exam.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                            <GraduationCap size={20} />
                          </div>
                          <div className="font-bold text-slate-900">{exam.title}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold">
                          {exam.subject}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-600 font-medium">{exam.class}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-slate-600">
                          <Calendar size={14} className="text-slate-400" />
                          <span className="text-sm">{exam.date}</span>
                        </div>
                      </td>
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
              <AlertCircle size={20} className="text-amber-500" />
              Exam Statistics
            </h3>
            <div className="space-y-4">
              {[
                { label: 'Upcoming Exams', value: '12', color: 'bg-blue-500' },
                { label: 'Results Pending', value: '4', color: 'bg-amber-500' },
                { label: 'Completed This Month', value: '8', color: 'bg-emerald-500' },
              ].map((stat, i) => (
                <div key={i} className="flex justify-between items-center p-4 bg-slate-50 rounded-xl">
                  <span className="text-sm font-medium text-slate-600">{stat.label}</span>
                  <span className={`px-3 py-1 rounded-lg text-white text-xs font-bold ${stat.color}`}>
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl text-white shadow-xl shadow-slate-900/20">
            <h3 className="font-bold text-lg flex items-center gap-2 mb-4">
              <BookOpen size={20} className="text-emerald-400" />
              Quick Grading
            </h3>
            <p className="text-slate-400 text-xs mb-6">Select an exam to start recording student grades and marks.</p>
            <button className="w-full py-3 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600 transition-all active:scale-95">
              Start Grading
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
