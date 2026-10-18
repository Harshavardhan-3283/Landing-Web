import React, { useState, useEffect } from 'react';
import {
  X,
  Lock,
  Download,
  RefreshCw,
  CheckCircle2,
  Phone,
  Mail,
  Building,
  Clock,
  AlertCircle,
  Database,
} from 'lucide-react';
import type { EnquiryRecord } from '../types';

interface TeamSubmissionsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TeamSubmissionsModal: React.FC<TeamSubmissionsModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [adminKey, setAdminKey] = useState<string>('devdoes-demo-admin-2026');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const fetchSubmissions = async (keyToUse: string) => {
    setIsLoading(true);
    setAuthError(null);
    try {
      const res = await fetch(`/api/enquiries?key=${encodeURIComponent(keyToUse)}`);
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Invalid Admin Access Key');
      }
      setEnquiries(data.enquiries || []);
      setIsAuthenticated(true);
    } catch (err: any) {
      setAuthError(err.message || 'Authentication error');
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      // Auto-attempt login with default key on open
      fetchSubmissions(adminKey);
    }
  }, [isOpen]);

  const handleUpdateStatus = async (id: string, newStatus: EnquiryRecord['status']) => {
    try {
      const res = await fetch(`/api/enquiries/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'X-Admin-Key': adminKey,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setEnquiries((prev) =>
          prev.map((e) => (e.id === id ? { ...e, status: newStatus } : e))
        );
      }
    } catch (err) {
      console.error('Failed to update status', err);
    }
  };

  const exportToCSV = () => {
    if (enquiries.length === 0) return;
    const headers = [
      'ID',
      'Full Name',
      'Business Name',
      'Work Email',
      'Mobile Number',
      'Industry',
      'Lead Volume',
      'Services',
      'Preferred Contact',
      'Created At',
      'Status',
    ];
    const rows = enquiries.map((e) => [
      `"${e.id}"`,
      `"${e.fullName}"`,
      `"${e.businessName}"`,
      `"${e.workEmail}"`,
      `"${e.mobileNumber}"`,
      `"${e.industry}"`,
      `"${e.monthlyLeadVolume}"`,
      `"${e.interestedServices.join('; ')}"`,
      `"${e.preferredContact}"`,
      `"${e.createdAt}"`,
      `"${e.status}"`,
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `DevDoes_Enquiries_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-5xl max-h-[90vh] bg-[#0c101d] border border-blue-500/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-left font-sans">
        {/* Header */}
        <div className="px-6 py-4 bg-[#090d18] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span>DevDoes Team Enquiry Triage</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Live Persistent Store
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Manage, audit, and follow up on demo submissions recorded from this website.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <>
                <button
                  type="button"
                  onClick={() => fetchSubmissions(adminKey)}
                  className="p-2 rounded-lg text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 text-xs flex items-center gap-1.5 transition-colors"
                  title="Refresh data"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                  <span className="hidden sm:inline">Refresh</span>
                </button>
                <button
                  type="button"
                  onClick={exportToCSV}
                  disabled={enquiries.length === 0}
                  className="p-2 rounded-lg text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 text-xs flex items-center gap-1.5 transition-colors disabled:opacity-50"
                  title="Download CSV report"
                >
                  <Download className="w-3.5 h-3.5 text-blue-400" />
                  <span className="hidden sm:inline">Export CSV</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 transition-colors ml-2"
              aria-label="Close portal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          {!isAuthenticated ? (
            <div className="max-w-md mx-auto py-12 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center mx-auto border border-blue-500/20">
                <Lock className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white">Team Authentication Required</h4>
              <p className="text-xs text-slate-400">
                Enter your <code className="text-blue-300">ADMIN_SECRET_KEY</code> to view submissions.
              </p>

              {authError && (
                <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <div className="flex gap-2">
                <input
                  type="password"
                  value={adminKey}
                  onChange={(e) => setAdminKey(e.target.value)}
                  placeholder="Enter admin secret key..."
                  className="flex-1 px-3.5 py-2 rounded-xl bg-[#090d18] border border-white/10 text-sm text-white focus:outline-none focus:border-blue-500 font-mono"
                />
                <button
                  type="button"
                  onClick={() => fetchSubmissions(adminKey)}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors"
                >
                  Authenticate
                </button>
              </div>
            </div>
          ) : enquiries.length === 0 ? (
            <div className="py-16 text-center text-slate-400 space-y-3">
              <CheckCircle2 className="w-10 h-10 text-blue-400 mx-auto opacity-75" />
              <h4 className="text-base font-bold text-white">No Demo Enquiries Recorded Yet</h4>
              <p className="text-xs max-w-md mx-auto text-slate-400">
                Submit an enquiry through the landing page form to test and observe real-time database persistence.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>
                  Showing <strong className="text-white">{enquiries.length}</strong> recorded submissions
                </span>
                <span className="font-mono text-[11px] text-blue-400">
                  Target Store: server/data/enquiries.json + Firestore
                </span>
              </div>

              <div className="overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#090d18] text-slate-400 uppercase font-mono tracking-wider border-b border-white/10">
                    <tr>
                      <th className="py-3 px-4">Tracking ID &amp; Date</th>
                      <th className="py-3 px-4">Contact &amp; Business</th>
                      <th className="py-3 px-4">Requirements &amp; Volume</th>
                      <th className="py-3 px-4">Triage Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {enquiries.map((enq) => (
                      <tr key={enq.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-3.5 px-4 font-mono">
                          <span className="text-blue-400 font-semibold block">{enq.id}</span>
                          <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-1">
                            <Clock className="w-3 h-3" />
                            {new Date(enq.createdAt).toLocaleString()}
                          </span>
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="font-bold text-white flex items-center gap-1.5">
                            <Building className="w-3.5 h-3.5 text-slate-400" />
                            <span>{enq.businessName}</span>
                          </div>
                          <div className="text-slate-300 mt-0.5">{enq.fullName}</div>
                          <div className="flex flex-col gap-0.5 mt-1 text-[11px] text-slate-400 font-mono">
                            <a href={`mailto:${enq.workEmail}`} className="hover:text-blue-400 flex items-center gap-1">
                              <Mail className="w-3 h-3 text-slate-400" /> {enq.workEmail}
                            </a>
                            <a href={`tel:${enq.mobileNumber}`} className="hover:text-blue-400 flex items-center gap-1">
                              <Phone className="w-3 h-3 text-slate-400" /> {enq.mobileNumber}
                            </a>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 space-y-1">
                          <div className="flex items-center gap-1.5">
                            <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20 text-[10px] font-semibold">
                              {enq.industry}
                            </span>
                            <span className="text-[10px] text-slate-400">{enq.monthlyLeadVolume}</span>
                          </div>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {enq.interestedServices.map((srv) => (
                              <span
                                key={srv}
                                className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-slate-300 border border-white/5"
                              >
                                {srv}
                              </span>
                            ))}
                          </div>
                          {enq.additionalRequirements && (
                            <p className="text-[11px] text-slate-400 italic bg-black/30 p-1.5 rounded border border-white/5 mt-1 max-w-xs">
                              "{enq.additionalRequirements}"
                            </p>
                          )}
                        </td>

                        <td className="py-3.5 px-4">
                          <select
                            value={enq.status}
                            onChange={(e) =>
                              handleUpdateStatus(enq.id, e.target.value as EnquiryRecord['status'])
                            }
                            className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold focus:outline-none ${
                              enq.status === 'new'
                                ? 'bg-blue-500/10 border-blue-500/30 text-blue-300'
                                : enq.status === 'contacted'
                                ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                                : enq.status === 'demo_scheduled'
                                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                                : 'bg-slate-800 border-white/10 text-slate-400'
                            }`}
                          >
                            <option value="new" className="bg-[#090d18] text-blue-300">
                              New Enquiry
                            </option>
                            <option value="contacted" className="bg-[#090d18] text-amber-300">
                              Contacted
                            </option>
                            <option value="demo_scheduled" className="bg-[#090d18] text-emerald-300">
                              Demo Scheduled
                            </option>
                            <option value="closed" className="bg-[#090d18] text-slate-400">
                              Closed
                            </option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
