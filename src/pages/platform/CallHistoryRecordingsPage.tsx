import React, { useState } from 'react';
import { PlatformLayout } from './PlatformLayout';
import { 
  Play, 
  Pause, 
  Download, 
  Search, 
  Filter, 
  FileSpreadsheet, 
  CheckCircle2, 
  Volume2, 
  Info,
  PhoneCall,
  ListFilter
} from 'lucide-react';
import { navigate } from '../../utils/router';

interface CallHistoryRecordingsPageProps {
  onOpenDemo?: () => void;
}

export const CallHistoryRecordingsPage: React.FC<CallHistoryRecordingsPageProps> = ({ onOpenDemo }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [selectedCallId, setSelectedCallId] = useState<string>('CALL-98214');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [workflowFilter, setWorkflowFilter] = useState<string>('all');

  const keyFeatures = [
    {
      title: 'View incoming and outgoing call records',
      description: 'Single centralized ledger displaying all historical and live calls across your team and automated campaigns.',
      icon: PhoneCall,
    },
    {
      title: 'Track outcomes accurately',
      description: 'Dispositions such as answered, no answer, busy, failed, or appointment booked are categorized instantaneously.',
      icon: ListFilter,
    },
    {
      title: 'Review available call recordings and transcripts',
      description: 'Listen to customer audio and read verbatim, speech-to-text transcripts with speaker labels and timestamps.',
      icon: Volume2,
    },
    {
      title: 'Filter records by date, status, and calling workflow',
      description: 'Slice data by specific campaigns, outcome tags, date intervals, or individual agent workflows in seconds.',
      icon: Filter,
    },
    {
      title: 'Export call history to Excel',
      description: 'Generate clean .XLSX spreadsheets with full caller metadata, durations, and notes for internal audits and CRM sync.',
      icon: FileSpreadsheet,
    },
  ];

  const callRecords = [
    {
      id: 'CALL-98214',
      date: 'Oct 26, 2026, 16:42',
      phone: '+91 98451 98***',
      type: 'Outbound Form Lead',
      workflow: 'Bangalore Real Estate Campaign',
      duration: '02m 45s',
      status: 'Appointment Booked',
      statusClass: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      hasAudio: true,
      transcriptExcerpt: 'Lead confirmed interest in 3BHK high-floor unit. Scheduled site walk-through for Thursday 11 AM.',
    },
    {
      id: 'CALL-98213',
      date: 'Oct 26, 2026, 16:30',
      phone: '+91 97110 32***',
      type: 'Inbound Hotline',
      workflow: 'Clinic General Enquiries',
      duration: '01m 18s',
      status: 'Answered',
      statusClass: 'bg-zinc-800 text-zinc-300 border-zinc-700',
      hasAudio: true,
      transcriptExcerpt: 'Caller enquired about consultation timings and doctor specialization. Information provided successfully.',
    },
    {
      id: 'CALL-98212',
      date: 'Oct 26, 2026, 16:15',
      phone: '+91 99002 45***',
      type: 'Outbound Batch',
      workflow: 'Service Renewal Follow-up',
      duration: '00m 32s',
      status: 'Busy / Callback Requested',
      statusClass: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
      hasAudio: true,
      transcriptExcerpt: 'Customer was driving and requested a callback tomorrow morning at 10 AM.',
    },
    {
      id: 'CALL-98211',
      date: 'Oct 26, 2026, 15:58',
      phone: '+91 98801 77***',
      type: 'Outbound Form Lead',
      workflow: 'Website Pricing Enquiry',
      duration: '00m 00s',
      status: 'No Answer',
      statusClass: 'bg-zinc-900 text-zinc-500 border-zinc-800',
      hasAudio: false,
      transcriptExcerpt: 'Dialed for 35s. No answer. Auto-queued for follow-up retry in 2 hours according to project policy.',
    },
  ];

  const filteredCalls = callRecords.filter((c) => {
    if (statusFilter !== 'all' && !c.status.toLowerCase().includes(statusFilter)) return false;
    if (workflowFilter !== 'all' && !c.type.toLowerCase().includes(workflowFilter)) return false;
    return true;
  });

  const activeCall = callRecords.find((c) => c.id === selectedCallId) || callRecords[0];

  return (
    <PlatformLayout
      category="FEATURES"
      title="Call History & Recordings"
      headline="Every Call. Every Outcome. One Workspace."
      description="Keep your calling activity organized with searchable call records, outcome tracking, and access to available recordings and transcripts. Give your team the visibility it needs to review conversations and follow up effectively."
      ctaText="Explore Call Management"
      onCtaClick={() => navigate('/', '#demo-form')}
      onOpenDemo={onOpenDemo}
      prevPage={{ title: 'AI Agent Training', href: '/platform/ai-agent-training' }}
      nextPage={{ title: 'Analytics & Reports', href: '/platform/analytics-reports' }}
    >
      {/* Large Realistic Call History Dashboard Mockup */}
      <div className="mb-20">
        <div className="rounded-3xl border border-zinc-900 bg-zinc-950 p-6 sm:p-8 text-white shadow-2xl">
          {/* Top Control Bar with Filters & Export */}
          <div className="flex flex-wrap items-center justify-between pb-6 border-b border-zinc-800 gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {/* Search input */}
              <div className="relative">
                <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search phone, ID or notes..."
                  className="bg-zinc-900 border border-zinc-800 rounded-xl pl-9 pr-4 py-1.5 text-xs font-mono text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-zinc-600"
                  readOnly
                  value=""
                />
              </div>

              {/* Status filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-1.5 text-xs font-mono text-zinc-300 focus:outline-none cursor-pointer"
              >
                <option value="all">All Outcomes</option>
                <option value="appointment">Appointment Booked</option>
                <option value="answered">Answered</option>
                <option value="busy">Busy / Callback</option>
                <option value="no answer">No Answer</option>
              </select>

              {/* Workflow filter */}
              <select
                value={workflowFilter}
                onChange={(e) => setWorkflowFilter(e.target.value)}
                className="bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-1.5 text-xs font-mono text-zinc-300 focus:outline-none cursor-pointer"
              >
                <option value="all">All Workflows</option>
                <option value="outbound">Outbound Leads</option>
                <option value="inbound">Inbound Hotline</option>
              </select>
            </div>

            {/* Export Button */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => alert('Demo mockup: In live workspace, exports filtered rows to .xlsx')}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export to Excel</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-6">
            {/* Table of Call Records (Left 7 cols) */}
            <div className="lg:col-span-7 overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-zinc-800 text-zinc-500">
                    <th className="pb-3 font-medium">Timestamp</th>
                    <th className="pb-3 font-medium">Caller</th>
                    <th className="pb-3 font-medium">Duration</th>
                    <th className="pb-3 font-medium">Outcome Status</th>
                    <th className="pb-3 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900">
                  {filteredCalls.map((call) => {
                    const isSelected = selectedCallId === call.id;
                    return (
                      <tr
                        key={call.id}
                        onClick={() => setSelectedCallId(call.id)}
                        className={`hover:bg-zinc-900/60 transition-colors cursor-pointer ${
                          isSelected ? 'bg-zinc-900/80' : ''
                        }`}
                      >
                        <td className="py-3.5 text-zinc-400">
                          <div>{call.date.split(',')[1]}</div>
                          <div className="text-[10px] text-zinc-600">{call.id}</div>
                        </td>
                        <td className="py-3.5">
                          <div className="text-white font-medium">{call.phone}</div>
                          <div className="text-[10px] text-zinc-500 truncate max-w-[140px]">{call.type}</div>
                        </td>
                        <td className="py-3.5 text-zinc-300">{call.duration}</td>
                        <td className="py-3.5">
                          <span className={`px-2 py-0.5 rounded-full border text-[10px] ${call.statusClass}`}>
                            {call.status}
                          </span>
                        </td>
                        <td className="py-3.5 text-right">
                          <span className={`text-[11px] underline ${isSelected ? 'text-white' : 'text-zinc-500'}`}>
                            {isSelected ? 'Viewing' : 'Inspect'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Call Detail Drawer / Audio Player & Transcript Preview (Right 5 cols) */}
            <div className="lg:col-span-5 rounded-2xl bg-zinc-900 border border-zinc-800 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-zinc-800 mb-4 text-xs font-mono">
                  <span className="text-zinc-400">INSPECTING: {activeCall.id}</span>
                  <span className={`px-2 py-0.5 rounded-full border text-[10px] ${activeCall.statusClass}`}>
                    {activeCall.status}
                  </span>
                </div>

                {/* Audio Waveform Player Mockup */}
                <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 mb-4">
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-2">
                    <span className="flex items-center gap-1.5 text-white">
                      <Volume2 className="w-3.5 h-3.5" />
                      Audio Recording
                    </span>
                    <span>{activeCall.hasAudio ? activeCall.duration : 'N/A'}</span>
                  </div>

                  {activeCall.hasAudio ? (
                    <div>
                      {/* Fake audio waveform bars */}
                      <div className="flex items-center gap-1 h-8 my-2">
                        {[40, 65, 80, 45, 90, 70, 50, 85, 95, 60, 40, 75, 85, 60, 45, 90, 100, 70, 55, 40, 65, 80, 50, 30].map((h, i) => (
                          <div
                            key={i}
                            style={{ height: `${h}%` }}
                            className={`flex-1 rounded-full ${i < 12 && isPlaying ? 'bg-white' : 'bg-zinc-700'}`}
                          />
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <button
                          onClick={() => setIsPlaying(!isPlaying)}
                          className="flex items-center gap-1.5 px-3 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-white font-mono text-xs cursor-pointer"
                        >
                          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                          <span>{isPlaying ? 'Pause' : 'Play Audio'}</span>
                        </button>
                        <span className="text-[11px] font-mono text-zinc-500">128 kbps MP3</span>
                      </div>
                    </div>
                  ) : (
                    <div className="text-xs text-zinc-500 py-3 text-center font-mono">
                      No audio stream generated (Unanswered call)
                    </div>
                  )}
                </div>

                {/* Verbatim Transcript Preview */}
                <div>
                  <span className="text-xs font-mono text-zinc-400 block mb-2">TRANSCRIPT & NOTES SUMMARY</span>
                  <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 leading-relaxed font-sans">
                    {activeCall.transcriptExcerpt}
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>Storage Retention: 90 Days</span>
                <span className="text-zinc-400">Encrypted AES-256</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Important Disclaimer Banner */}
      <div className="mb-16 rounded-2xl bg-zinc-100 border border-zinc-300 p-4 sm:p-5 flex items-start gap-3 text-xs text-zinc-700">
        <Info className="w-5 h-5 text-zinc-800 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-zinc-950 block mb-0.5">Note on Recordings and Transcripts Availability:</span>
          Recordings and transcripts are available only where supported by the actual system, applicable telecommunication carrier regulations, and your project configuration settings.
        </div>
      </div>

      {/* 5 Key Features Grid */}
      <div className="mb-12">
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-1">Visibility & Auditability</div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-950">
            Key Call History Features
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {keyFeatures.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div key={idx} className="p-6 rounded-2xl border border-zinc-200 bg-white hover:border-zinc-400 transition-all">
                <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-zinc-900" />
                </div>
                <div className="text-xs font-mono font-bold text-zinc-400 mb-1">Feature 0{idx + 1}</div>
                <h3 className="text-base font-bold text-zinc-950 mb-2 leading-snug">{feat.title}</h3>
                <p className="text-xs text-zinc-600 leading-relaxed">{feat.description}</p>
              </div>
            );
          })}

          {/* Business Value Highlight Card */}
          <div className="p-6 rounded-2xl border border-zinc-900 bg-zinc-950 text-white flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-2">Business Value</div>
              <h3 className="text-base font-bold text-white mb-2">Effortless Visibility</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Improve visibility into customer interactions without manually tracking every call. Ensure supervisor audits and customer commitments are kept intact.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between text-xs font-mono text-zinc-300">
              <span>Complete Audits</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
          </div>
        </div>
      </div>
    </PlatformLayout>
  );
};
