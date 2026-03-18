import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  MoreVertical, 
  Mail, 
  Phone, 
  CheckCircle2, 
  XCircle, 
  Clock,
  Eye,
  FileText
} from 'lucide-react';
import { Admission } from '../types';
import { SocialShare } from '../components/SocialShare';
import { useAuth } from '../context/AuthContext';

const MOCK_ADMISSIONS: Admission[] = [
  { id: '1', studentName: 'John Doe', email: 'john.d@example.com', phone: '+1 555-0101', gradeApplyingFor: 'Grade 10', previousSchool: 'Central High', status: 'pending', appliedDate: '2026-03-15' },
  { id: '2', studentName: 'Jane Smith', email: 'jane.s@example.com', phone: '+1 555-0102', gradeApplyingFor: 'Grade 12', previousSchool: 'Westside Academy', status: 'reviewed', appliedDate: '2026-03-14' },
  { id: '3', studentName: 'Mike Ross', email: 'mike.r@example.com', phone: '+1 555-0103', gradeApplyingFor: 'Grade 9', previousSchool: 'Pearson High', status: 'accepted', appliedDate: '2026-03-12' },
  { id: '4', studentName: 'Rachel Zane', email: 'rachel.z@example.com', phone: '+1 555-0104', gradeApplyingFor: 'Grade 11', previousSchool: 'Zane Prep', status: 'rejected', appliedDate: '2026-03-10' },
  { id: '5', studentName: 'Harvey Specter', email: 'harvey.s@example.com', phone: '+1 555-0105', gradeApplyingFor: 'Grade 10', previousSchool: 'Specter Academy', status: 'pending', appliedDate: '2026-03-18' },
];

export const AdmissionsAdmin: React.FC = () => {
  const { userRole } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  if (userRole !== 'admin') {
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

  const filteredAdmissions = MOCK_ADMISSIONS.filter(a => 
    a.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.gradeApplyingFor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDownloadCSV = () => {
    const headers = 'ID,Student Name,Email,Phone,Grade,Previous School,Status,Applied Date\n';
    const rows = filteredAdmissions.map(a => `${a.id},${a.studentName},${a.email},${a.phone},${a.gradeApplyingFor},${a.previousSchool},${a.status},${a.appliedDate}`).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'admissions_list.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Admissions Management</h2>
          <p className="text-slate-500 mt-1">Review and manage new student applications.</p>
        </div>
        <div className="flex items-center gap-4">
          <SocialShare url={window.location.href} title="Managing our new admissions on SchoolHub!" />
          <button 
            onClick={handleDownloadCSV}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-medium hover:bg-slate-50 transition-all shadow-sm active:scale-95"
          >
            <Download size={20} />
            <span>Export CSV</span>
          </button>
        </div>
      </header>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search applications..."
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
                <th className="px-6 py-4">Applicant</th>
                <th className="px-6 py-4">Grade</th>
                <th className="px-6 py-4">Previous School</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredAdmissions.map((admission) => (
                <tr key={admission.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold">
                        {admission.studentName.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">{admission.studentName}</div>
                        <div className="text-xs text-slate-500">{admission.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold">
                      {admission.gradeApplyingFor}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600 font-medium">{admission.previousSchool}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 w-fit ${
                      admission.status === 'accepted' ? 'bg-emerald-100 text-emerald-600' : 
                      admission.status === 'rejected' ? 'bg-rose-100 text-rose-600' : 
                      admission.status === 'reviewed' ? 'bg-blue-100 text-blue-600' :
                      'bg-amber-100 text-amber-600'
                    }`}>
                      {admission.status === 'accepted' && <CheckCircle2 size={14} />}
                      {admission.status === 'rejected' && <XCircle size={14} />}
                      {admission.status === 'reviewed' && <Eye size={14} />}
                      {admission.status === 'pending' && <Clock size={14} />}
                      {admission.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-500 text-sm">{admission.appliedDate}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 text-slate-400 hover:text-emerald-500 hover:bg-emerald-50 rounded-lg transition-all" title="Accept">
                        <CheckCircle2 size={18} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all" title="Reject">
                        <XCircle size={18} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-slate-900 rounded-lg transition-all">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
