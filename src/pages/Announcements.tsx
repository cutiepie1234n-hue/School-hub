import React, { useState } from 'react';
import { 
  Bell, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Clock, 
  Tag, 
  ArrowUpRight, 
  MoreVertical,
  AlertCircle,
  Calendar,
  CheckCircle2
} from 'lucide-react';
import { Announcement } from '../types';
import { SocialShare } from '../components/SocialShare';

const MOCK_ANNOUNCEMENTS: Announcement[] = [
  { id: '1', title: 'Final Exam Schedule Published', content: 'The final exam schedule for the current semester is now available for all grades. Please check your respective portals.', date: '2026-03-18', category: 'academic' },
  { id: '2', title: 'Annual Sports Day Registration', content: 'Registration for the upcoming annual sports day is now open. Interested students can sign up at the physical education department.', date: '2026-03-17', category: 'event' },
  { id: '3', title: 'Maintenance Notice: Library Closed', content: 'The school library will be closed for maintenance this Friday, March 20th. We apologize for any inconvenience.', date: '2026-03-16', category: 'urgent' },
  { id: '4', title: 'Parent-Teacher Meeting', content: 'A parent-teacher meeting is scheduled for next Saturday. Please ensure your parents are informed and attend the session.', date: '2026-03-15', category: 'academic' },
  { id: '5', title: 'New Science Club Formation', content: 'We are excited to announce the formation of a new Science Club. Join us for the introductory session this Wednesday.', date: '2026-03-14', category: 'event' },
];

export const AnnouncementsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAnnouncements = MOCK_ANNOUNCEMENTS.filter(a => 
    a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDownloadAnnouncements = () => {
    const content = "SchoolHub Announcements - March 2026\n\n" + 
      filteredAnnouncements.map(a => `${a.date} [${a.category.toUpperCase()}]: ${a.title}\n${a.content}`).join('\n\n') + 
      "\n\nGenerated on: " + new Date().toLocaleString();
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'announcements_archive.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Announcements</h2>
          <p className="text-slate-500 mt-1">Create, manage, and broadcast school-wide notices and notifications.</p>
        </div>
        <div className="flex items-center gap-4">
          <SocialShare url={window.location.href} title="Stay updated with our school's latest announcements on SchoolHub!" />
          <button 
            onClick={handleDownloadAnnouncements}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-medium hover:bg-slate-50 transition-all shadow-sm active:scale-95"
          >
            <Download size={20} />
            <span>Export Archive</span>
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-emerald-500 text-white rounded-xl font-medium hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20 active:scale-95">
            <Plus size={20} />
            <span>Post Notice</span>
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
                  placeholder="Search announcements..."
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className="p-3 bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100 transition-all">
                <Filter size={18} />
              </button>
            </div>

            <div className="divide-y divide-slate-50">
              {filteredAnnouncements.map((ann) => (
                <div key={ann.id} className="p-8 hover:bg-slate-50/50 transition-colors group relative">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl ${
                        ann.category === 'academic' ? 'bg-blue-100 text-blue-600' : 
                        ann.category === 'event' ? 'bg-emerald-100 text-emerald-600' : 
                        'bg-rose-100 text-rose-600'
                      }`}>
                        {ann.category === 'academic' && <CheckCircle2 size={20} />}
                        {ann.category === 'event' && <Calendar size={20} />}
                        {ann.category === 'urgent' && <AlertCircle size={20} />}
                      </div>
                      <span className={`text-xs font-bold uppercase tracking-widest ${
                        ann.category === 'academic' ? 'text-blue-500' : 
                        ann.category === 'event' ? 'text-emerald-500' : 
                        'text-rose-500'
                      }`}>
                        {ann.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-slate-400 font-medium flex items-center gap-1.5">
                        <Clock size={14} /> {ann.date}
                      </span>
                      <button className="p-2 text-slate-300 hover:text-slate-900 rounded-lg transition-all">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors flex items-center gap-2">
                      {ann.title}
                      <ArrowUpRight size={18} className="text-slate-200 group-hover:text-emerald-400 transition-colors" />
                    </h3>
                    <p className="text-slate-600 leading-relaxed">{ann.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="font-bold text-lg flex items-center gap-2 mb-6">
              <Tag size={20} className="text-indigo-500" />
              Categories
            </h3>
            <div className="space-y-3">
              {[
                { label: 'Academic', count: 12, color: 'bg-blue-500' },
                { label: 'Events', count: 8, color: 'bg-emerald-500' },
                { label: 'Urgent', count: 3, color: 'bg-rose-500' },
                { label: 'General', count: 15, color: 'bg-slate-500' },
              ].map((cat, i) => (
                <button key={i} className="w-full flex justify-between items-center p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-all border border-transparent hover:border-slate-200">
                  <span className="text-sm font-bold text-slate-700">{cat.label}</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-white text-[10px] font-black ${cat.color}`}>
                    {cat.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 p-8 rounded-3xl text-white shadow-2xl shadow-slate-900/40 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full -mr-16 -mt-16 blur-2xl" />
            <div className="relative z-10 space-y-6">
              <div className="bg-emerald-500/20 p-3 rounded-2xl w-fit text-emerald-400">
                <Bell size={32} />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">Broadcast Center</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Send instant notifications to all students, parents, and teachers via email and SMS.</p>
              </div>
              <button className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20 active:scale-95">
                Send Broadcast
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
