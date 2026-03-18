import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  Download, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  Filter,
  Search
} from 'lucide-react';
import { ScheduleItem } from '../types';
import { SocialShare } from '../components/SocialShare';

const MOCK_SCHEDULE: ScheduleItem[] = [
  { id: '1', subject: 'Mathematics', time: '08:00 AM - 09:30 AM', room: 'Room 101', teacher: 'Dr. Smith' },
  { id: '2', subject: 'Physics Lab', time: '10:00 AM - 11:30 AM', room: 'Lab 2', teacher: 'Prof. Jones' },
  { id: '3', subject: 'English Lit', time: '12:00 PM - 01:30 PM', room: 'Room 204', teacher: 'Ms. Davis' },
  { id: '4', subject: 'History', time: '02:00 PM - 03:30 PM', room: 'Room 105', teacher: 'Mr. Wilson' },
  { id: '5', subject: 'Chemistry', time: '04:00 PM - 05:30 PM', room: 'Room 302', teacher: 'Dr. Brown' },
];

export const SchedulePage: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState('Monday');

  const handleDownloadTimetable = () => {
    const content = `SchoolHub Class Timetable - ${selectedDay}\n\n` + 
      MOCK_SCHEDULE.map(s => `${s.time}: ${s.subject} (${s.room}) - ${s.teacher}`).join('\n') + 
      "\n\nGenerated on: " + new Date().toLocaleString();
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `timetable_${selectedDay.toLowerCase()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Class Schedule</h2>
          <p className="text-slate-500 mt-1">Manage weekly timetables, room allocations, and teacher assignments.</p>
        </div>
        <div className="flex items-center gap-4">
          <SocialShare url={window.location.href} title="Check out our weekly class schedule on SchoolHub!" />
          <button 
            onClick={handleDownloadTimetable}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-medium hover:bg-slate-50 transition-all shadow-sm active:scale-95"
          >
            <Download size={20} />
            <span>Export Timetable</span>
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-emerald-500 text-white rounded-xl font-medium hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20 active:scale-95">
            <Plus size={20} />
            <span>Add Class</span>
          </button>
        </div>
      </header>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row gap-6 justify-between items-center">
          <div className="flex gap-2 p-1 bg-slate-100 rounded-xl w-full md:w-auto overflow-x-auto no-scrollbar">
            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-6 py-2 rounded-lg text-sm font-bold transition-all whitespace-nowrap ${
                  selectedDay === day 
                    ? 'bg-white text-emerald-600 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {day}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search classes..."
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              />
            </div>
            <button className="p-3 bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100 transition-all">
              <Filter size={18} />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {MOCK_SCHEDULE.map((item) => (
            <div key={item.id} className="flex flex-col md:flex-row md:items-center gap-6 p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/30 transition-all group">
              <div className="flex items-center gap-4 md:w-48">
                <div className="p-3 bg-white rounded-xl shadow-sm text-emerald-500 group-hover:scale-110 transition-transform">
                  <Clock size={24} />
                </div>
                <div className="font-bold text-slate-900 text-sm">{item.time}</div>
              </div>
              
              <div className="flex-1 space-y-1">
                <h4 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">{item.subject}</h4>
                <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1.5"><MapPin size={14} /> {item.room}</span>
                  <span className="flex items-center gap-1.5"><User size={14} /> {item.teacher}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-50 transition-all">
                  Edit
                </button>
                <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-50 transition-all">
                  Reschedule
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
