import React, { useState } from 'react';
import {
  PhoneCall,
  CalendarCheck,
  PhoneForwarded,
  PhoneMissed,
  Play,
  Pause,
  Volume2,
  FileText,
  Filter,
  CheckCircle2,
  Sparkles,
  Info,
} from 'lucide-react';
import { SAMPLE_DASHBOARD_METRICS, SAMPLE_RECENT_CALLS } from '../data/siteContent';

export const DashboardPreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'appointments' | 'completed' | 'callbacks'>('all');
  const [playingCallId, setPlayingCallId] = useState<string | null>('C-9021');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);

  const filteredCalls = SAMPLE_RECENT_CALLS.filter((call) => {
    if (activeTab === 'appointments') return call.status.includes('Appointment');
    if (activeTab === 'completed') return call.status === 'AI Completed';
    if (activeTab === 'callbacks') return call.status.includes('Callback');
    return true;
  });

  const activeCall = SAMPLE_RECENT_CALLS.find((c) => c.id === playingCallId) || SAMPLE_RECENT_CALLS[0];

  const togglePlayAudio = (callId: string) => {
    if (playingCallId === callId) {
      setIsPlaying(!isPlaying);
    } else {
      setPlayingCallId(callId);
      setIsPlaying(true);
    }
  };

  return (
    <section id="dashboard-preview" className="py-24 bg-[#080c16] relative border-t border-white/5">
      {/* Subtle backdrop glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-xs font-semibold text-blue-300">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Interactive Operations Telemetry</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Everything You Need to{' '}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-violet-400 bg-clip-text text-transparent">
              Track Your Leads.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300">
            A comprehensive client dashboard giving complete transparency into live AI conversations, appointment bookings, recordings, and lead qualification outcomes.
          </p>
        </div>

        {/* Product UI Frame Mockup */}
        <div className="mt-14 rounded-2xl bg-[#0c101d] border border-white/15 shadow-2xl overflow-hidden text-left">
          {/* Top Bar with Product Chrome */}
          <div className="px-6 py-4 bg-[#090d18] border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
              </div>
              <div className="h-4 w-px bg-white/10 mx-1"></div>
              <span className="text-xs font-semibold text-white tracking-wide">
                DevDoes Client Portal
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-blue-300 font-mono">
                Workspace: Prime Properties Ltd.
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-mono bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Telephony Active
              </span>
              <span className="text-xs text-slate-400 bg-white/5 px-2.5 py-1 rounded-md border border-white/10 hidden sm:inline-block">
                Timezone: IST (UTC+05:30)
              </span>
            </div>
          </div>

          {/* Sample Data Disclaimer Banner */}
          <div className="px-6 py-2.5 bg-blue-950/40 border-b border-blue-500/20 flex items-center justify-between text-xs text-blue-200">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-blue-400 shrink-0" />
              <span>
                <strong>Demonstration Preview:</strong> The metrics and call records shown below represent realistic sample data to illustrate the dashboard interface.
              </span>
            </div>
            <span className="text-[10px] uppercase font-mono tracking-wider text-blue-300/80 hidden sm:inline">
              Sample Model v2.4
            </span>
          </div>

          {/* Metric Cards Row */}
          <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-[#0a0e19]">
            {/* Metric 1 */}
            <div className="p-4 rounded-xl bg-[#0f1527] border border-white/10">
              <div className="flex items-center justify-between text-slate-400 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">Total Calls</span>
                <PhoneCall className="w-4 h-4 text-blue-400" />
              </div>
              <div className="text-2xl font-bold text-white font-mono">
                {SAMPLE_DASHBOARD_METRICS.totalCalls}
              </div>
              <div className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                <span className="text-emerald-400 font-medium">1,800 Connected</span>
                <span>•</span>
                <span>42 Unanswered</span>
              </div>
            </div>

            {/* Metric 2 */}
            <div className="p-4 rounded-xl bg-[#0f1527] border border-white/10">
              <div className="flex items-center justify-between text-slate-400 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">Appointments Booked</span>
                <CalendarCheck className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-bold text-emerald-400 font-mono">
                {SAMPLE_DASHBOARD_METRICS.appointmentsBooked}
              </div>
              <div className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                <span className="text-white font-medium">Direct Calendar Sync</span>
                <span>•</span>
                <span>0 Conflicts</span>
              </div>
            </div>

            {/* Metric 3 */}
            <div className="p-4 rounded-xl bg-[#0f1527] border border-white/10">
              <div className="flex items-center justify-between text-slate-400 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">Scheduled Callbacks</span>
                <PhoneForwarded className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-2xl font-bold text-white font-mono">
                {SAMPLE_DASHBOARD_METRICS.scheduledCallbacks}
              </div>
              <div className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                <span className="text-amber-400 font-medium">Auto-Queued</span>
                <span>•</span>
                <span>Customer Preferred Times</span>
              </div>
            </div>

            {/* Metric 4 */}
            <div className="p-4 rounded-xl bg-[#0f1527] border border-white/10">
              <div className="flex items-center justify-between text-slate-400 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">No-Answer &amp; Busy</span>
                <PhoneMissed className="w-4 h-4 text-rose-400" />
              </div>
              <div className="text-2xl font-bold text-white font-mono">
                {SAMPLE_DASHBOARD_METRICS.noAnswerBusy}
              </div>
              <div className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                <span className="text-blue-300 font-medium">WhatsApp Fallback</span>
                <span>•</span>
                <span>100% Handled</span>
              </div>
            </div>
          </div>

          {/* Main Dashboard Workspace: Table & Interactive Audio Player */}
          <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#0c101d] border-t border-white/10">
            {/* Recent Call Activity Table */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-slate-400" />
                  <h3 className="text-sm font-bold text-white">Recent Call Activity</h3>
                </div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-1 bg-[#090d18] p-1 rounded-lg border border-white/10 text-xs">
                  <button
                    type="button"
                    onClick={() => setActiveTab('all')}
                    className={`px-2.5 py-1 rounded-md transition-colors ${
                      activeTab === 'all' ? 'bg-blue-600 text-white font-semibold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    All
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('appointments')}
                    className={`px-2.5 py-1 rounded-md transition-colors ${
                      activeTab === 'appointments' ? 'bg-blue-600 text-white font-semibold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Booked
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('completed')}
                    className={`px-2.5 py-1 rounded-md transition-colors ${
                      activeTab === 'completed' ? 'bg-blue-600 text-white font-semibold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    AI Completed
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('callbacks')}
                    className={`px-2.5 py-1 rounded-md transition-colors ${
                      activeTab === 'callbacks' ? 'bg-blue-600 text-white font-semibold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Callbacks
                  </button>
                </div>
              </div>

              {/* Call Records Table */}
              <div className="overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#090d18] text-slate-400 font-semibold uppercase tracking-wider border-b border-white/10">
                    <tr>
                      <th className="py-3 px-4">Lead / Source</th>
                      <th className="py-3 px-3">Outcome Status</th>
                      <th className="py-3 px-3">Duration</th>
                      <th className="py-3 px-3">Recording</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-sans">
                    {filteredCalls.map((call) => {
                      const isSelected = playingCallId === call.id;
                      return (
                        <tr
                          key={call.id}
                          onClick={() => setPlayingCallId(call.id)}
                          className={`hover:bg-white/[0.03] transition-colors cursor-pointer ${
                            isSelected ? 'bg-blue-600/10' : ''
                          }`}
                        >
                          <td className="py-3 px-4">
                            <div className="font-semibold text-white">{call.leadName}</div>
                            <div className="text-[11px] text-slate-400 font-mono mt-0.5">{call.phone}</div>
                            <div className="text-[10px] text-slate-400">{call.source}</div>
                          </td>

                          <td className="py-3 px-3">
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border ${
                                call.statusColor === 'emerald'
                                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300'
                                  : call.statusColor === 'blue'
                                  ? 'bg-blue-500/10 border-blue-500/20 text-blue-300'
                                  : call.statusColor === 'amber'
                                  ? 'bg-amber-500/10 border-amber-500/20 text-amber-300'
                                  : 'bg-rose-500/10 border-rose-500/20 text-rose-300'
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  call.statusColor === 'emerald'
                                    ? 'bg-emerald-400'
                                    : call.statusColor === 'blue'
                                    ? 'bg-blue-400'
                                    : call.statusColor === 'amber'
                                    ? 'bg-amber-400'
                                    : 'bg-rose-400'
                                }`}
                              ></span>
                              {call.status}
                            </span>
                            <p className="text-[11px] text-slate-400 mt-1 max-w-[200px] truncate">
                              {call.outcome}
                            </p>
                          </td>

                          <td className="py-3 px-3 font-mono text-slate-300">
                            {call.duration}
                            <span className="block text-[10px] text-slate-400 font-sans">{call.timestamp}</span>
                          </td>

                          <td className="py-3 px-3">
                            {call.hasAudio ? (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  togglePlayAudio(call.id);
                                }}
                                className={`p-2 rounded-lg border transition-all ${
                                  isSelected && isPlaying
                                    ? 'bg-blue-600 text-white border-blue-400'
                                    : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
                                }`}
                                title="Play call recording"
                              >
                                {isSelected && isPlaying ? (
                                  <Pause className="w-3.5 h-3.5" />
                                ) : (
                                  <Play className="w-3.5 h-3.5" />
                                )}
                              </button>
                            ) : (
                              <span className="text-[10px] text-slate-400 font-mono">No audio</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Lead Distribution Bar */}
              <div className="p-4 rounded-xl bg-[#090d18] border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-white">Lead Status Distribution</span>
                  <span className="text-slate-400">Total Analyzed: 1,842 Leads</span>
                </div>
                <div className="h-2.5 rounded-full bg-white/5 flex overflow-hidden">
                  <div style={{ width: '68%' }} className="bg-blue-500" title="AI Resolved (68%)"></div>
                  <div style={{ width: '14%' }} className="bg-emerald-500" title="Appointments (14%)"></div>
                  <div style={{ width: '12%' }} className="bg-amber-500" title="Callbacks (12%)"></div>
                  <div style={{ width: '6%' }} className="bg-rose-500" title="Unanswered (6%)"></div>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span> AI Resolved (68%)
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Booked (14%)
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span> Callbacks (12%)
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-rose-500"></span> Fallback (6%)
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Audio Player & Spoken Transcript Inspection */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-5 rounded-xl bg-[#0f1424] border border-blue-500/30 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-blue-400" />
                    <span className="text-xs font-bold text-white">Call Recording &amp; Audio Audit</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20">
                    {activeCall.id}
                  </span>
                </div>

                {/* Call Header */}
                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-white text-sm">{activeCall.leadName}</h4>
                    <span className="text-xs font-mono text-slate-400">{activeCall.duration}</span>
                  </div>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">{activeCall.phone}</p>
                </div>

                {/* Player Controls & Visual Waveform */}
                <div className="p-4 rounded-xl bg-[#090d18] border border-white/5 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => togglePlayAudio(activeCall.id)}
                        className="w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/30 transition-all"
                        aria-label={isPlaying ? 'Pause' : 'Play'}
                      >
                        {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                      </button>
                      <div className="text-xs font-mono text-slate-300">
                        {isPlaying ? '01:42' : '00:00'} <span className="text-slate-400">/ {activeCall.duration}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-[11px] font-mono">
                      {[1.0, 1.25, 1.5].map((speed) => (
                        <button
                          key={speed}
                          type="button"
                          onClick={() => setPlaybackSpeed(speed)}
                          className={`px-2 py-0.5 rounded transition-colors ${
                            playbackSpeed === speed
                              ? 'bg-blue-600 text-white font-semibold'
                              : 'bg-white/5 text-slate-400 hover:text-white'
                          }`}
                        >
                          {speed}x
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Dynamic Waveform */}
                  <div className="flex items-center gap-1 h-10 px-2 py-1 bg-black/40 rounded-lg justify-between">
                    {[14, 28, 20, 36, 18, 42, 24, 32, 16, 38, 22, 45, 28, 18, 30, 22, 34, 16, 26, 38, 20, 30].map(
                      (h, idx) => (
                        <span
                          key={idx}
                          style={{ height: `${h}px` }}
                          className={`w-1 rounded-full transition-all duration-300 ${
                            isPlaying
                              ? 'bg-gradient-to-t from-blue-500 to-indigo-400 animate-pulse'
                              : 'bg-slate-700'
                          }`}
                        />
                      )
                    )}
                  </div>
                </div>

                {/* Spoken Dialogue Transcript Box */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-semibold text-slate-300 flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5 text-blue-400" />
                      Synchronized Transcript
                    </span>
                    <span className="font-mono text-[10px]">Sentiment: Positive (0.92)</span>
                  </div>

                  <div className="p-3 rounded-lg bg-[#090d18] border border-white/5 space-y-2.5 max-h-48 overflow-y-auto text-xs leading-relaxed">
                    <div className="p-2 rounded bg-[#0e1424] border border-blue-500/20">
                      <span className="text-blue-400 font-bold block mb-0.5">🤖 DevDoes AI Agent (00:03):</span>
                      <p className="text-slate-300">
                        "Hello Rajesh garu, thank you for submitting your enquiry for the Whitefield 3BHK project on our website. Are you available for a brief site visit this weekend?"
                      </p>
                    </div>

                    <div className="p-2 rounded bg-white/5 border border-white/5">
                      <span className="text-emerald-400 font-bold block mb-0.5">👤 Lead (Rajesh) (00:28):</span>
                      <p className="text-slate-300">
                        "Yes, Saturday afternoon around 11:30 AM would be great. Can you also send me the floor plan brochure?"
                      </p>
                    </div>

                    <div className="p-2 rounded bg-[#0e1424] border border-blue-500/20">
                      <span className="text-blue-400 font-bold block mb-0.5">🤖 DevDoes AI Agent (00:46):</span>
                      <p className="text-slate-300">
                        "Certainly! I have scheduled your site visit for Saturday at 11:30 AM with our project specialist. I am also sending the brochure and location pin immediately to your WhatsApp."
                      </p>
                    </div>
                  </div>
                </div>

                {/* Outcome confirmation pill */}
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2 text-xs text-emerald-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Action taken: Synced with Google Calendar &amp; WhatsApp message sent.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
