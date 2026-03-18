import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  Filter, 
  Download, 
  MoreVertical, 
  Mail, 
  Phone, 
  MapPin,
  UserPlus
} from 'lucide-react';
import { Student } from '../types';
import { SocialShare } from '../components/SocialShare';
import { useAuth } from '../context/AuthContext';
import { XCircle } from 'lucide-react';

const MOCK_STUDENTS: Student[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice.j@school.edu', grade: '10-A', attendance: 98 },
  { id: '2', name: 'Bob Smith', email: 'bob.s@school.edu', grade: '12-B', attendance: 92 },
  { id: '3', name: 'Charlie Brown', email: 'charlie.b@school.edu', grade: '9-C', attendance: 85 },
  { id: '4', name: 'Diana Prince', email: 'diana.p@school.edu', grade: '11-A', attendance: 95 },
  { id: '5', name: 'Ethan Hunt', email: 'ethan.h@school.edu', grade: '10-B', attendance: 88 },
];

export const StudentsPage: React.FC = () => {
  const { userRole } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  if (userRole !== 'admin' && userRole !== 'teacher') {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
        <div className="p-4 bg-rose-50 text-rose-600 rounded-2xl font-bold flex items-center gap-2">
          <XCircle size={24} />
          <span>Access Denied</span>
        </div>
        <p className="text-slate-500">You do not have permission to view this page.</p>
      </div>
    );
  }

  const filteredStudents = MOCK_STUDENTS.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.grade.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDownloadCSV = () => {
    const headers = 'ID,Name,Email,Grade,Attendance(%)\n';
    const rows = filteredStudents.map(s => `${s.id},${s.name},${s.email},${s.grade},${s.attendance}`).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'students_list.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Student Management</h2>
          <p className="text-slate-500 mt-1">Manage student profiles, academic records, and enrollment.</p>
        </div>
        <div className="flex items-center gap-4">
          <SocialShare url={window.location.href} title="Managing our bright students on SchoolHub!" />
          <button 
            onClick={handleDownloadCSV}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-medium hover:bg-slate-50 transition-all shadow-sm active:scale-95"
          >
            <Download size={20} />
            <span>Export CSV</span>
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-emerald-500 text-white rounded-xl font-medium hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20 active:scale-95">
            <UserPlus size={20} />
            <span>Add Student</span>
          </button>
        </div>
      </header>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search students by name, email or grade..."
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-3 bg-slate-50 text-slate-600 rounded-xl font-medium hover:bg-slate-100 transition-all">
              <Filter size={18} />
              <span>Filters</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Grade</th>
                <th className="px-6 py-4">Attendance</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">{student.name}</div>
                        <div className="text-xs text-slate-500">ID: #{student.id.padStart(4, '0')}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold">
                      {student.grade}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden w-24">
                        <div 
                          className={`h-full rounded-full ${student.attendance > 90 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                          style={{ width: `${student.attendance}%` }}
                        />
                      </div>
                      <span className="text-sm font-bold text-slate-700">{student.attendance}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all" title="Email">
                        <Mail size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-emerald-500 hover:bg-emerald-50 rounded-lg transition-all" title="Call">
                        <Phone size={16} />
                      </button>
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
        
        {filteredStudents.length === 0 && (
          <div className="p-12 text-center space-y-4">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-300">
              <Search size={32} />
            </div>
            <div className="space-y-1">
              <p className="font-bold text-slate-900">No students found</p>
              <p className="text-slate-500 text-sm">Try adjusting your search or filters to find what you're looking for.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
