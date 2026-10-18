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
    <section id="dashboard-preview" className="py-28 bg-black text-white relative border-t border-white/10">
      <div className="absolute inset-0 bg-grid-dark opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/20 bg-zinc-900 text-xs font-bold text-white uppercase tracking-wider">
            <span>Operations Telemetry</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Everything You Need to Track Your Leads.
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 font-medium">
            A comprehensive client dashboard giving complete transparency into live AI conversations, appointment bookings, recordings, and lead qualification outcomes.
          </p>
        </div>

        {/* Dashboard Product UI Mockup */}
        <div className="mt-14 rounded-2xl bg-zinc-950 border border-white/15 shadow-2xl overflow-hidden text-left">
          {/* Top Bar Chrome */}
          <div className="px-6 py-4 bg-black text-white border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-600"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-500"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-white"></span>
              </div>
              <div className="h-4 w-px bg-zinc-800 mx-1"></div>
              <span className="text-xs font-bold text-white tracking-wide">
                DevDoes Client Portal
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded bg-zinc-900 border border-white/15 text-zinc-300 font-mono">
                Workspace: Prime Properties Ltd.
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-black font-mono font-bold bg-white px-2.5 py-1 rounded-md">
                <span className="w-2 h-2 rounded-full bg-black"></span>
                Telephony Active
              </span>
            </div>
          </div>

          {/* Demonstration Notice */}
          <div className="px-6 py-2.5 bg-zinc-900 border-b border-white/10 flex items-center justify-between text-xs text-zinc-300 font-medium">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-white shrink-0" />
              <span>
                <strong>Demonstration Preview:</strong> Metrics and call records shown below illustrate the dashboard interface using realistic sample data.
              </span>
            </div>
            <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 hidden sm:inline">
              Sample Model v2.4
            </span>
          </div>

          {/* Metric Cards Row */}
          <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-black border-b border-white/10">
            {/* Metric 1 */}
            <div className="p-5 rounded-xl bg-zinc-950 border border-white/15">
              <div className="flex items-center justify-between text-zinc-400 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-white">Total Calls</span>
                <PhoneCall className="w-4 h-4 text-white" />
              </div>
              <div className="text-3xl font-black text-white font-mono">
                {SAMPLE_DASHBOARD_METRICS.totalCalls}
              </div>
              <div className="text-xs text-zinc-400 mt-1 font-medium">
                <span>1,800 Connected</span> • <span>42 Unanswered</span>
              </div>
            </div>

            {/* Metric 2 */}
            <div className="p-5 rounded-xl bg-zinc-950 border border-white/15">
              <div className="flex items-center justify-between text-zinc-400 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-white">Appointments Booked</span>
                <CalendarCheck className="w-4 h-4 text-white" />
              </div>
              <div className="text-3xl font-black text-white font-mono">
                {SAMPLE_DASHBOARD_METRICS.appointmentsBooked}
              </div>
              <div className="text-xs text-zinc-400 mt-1 font-medium">
                <span>Direct Calendar Sync</span> • <span>0 Conflicts</span>
              </div>
            </div>

            {/* Metric 3 */}
            <div className="p-5 rounded-xl bg-zinc-950 border border-white/15">
              <div className="flex items-center justify-between text-zinc-400 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-white">Scheduled Callbacks</span>
                <PhoneForwarded className="w-4 h-4 text-white" />
              </div>
              <div className="text-3xl font-black text-white font-mono">
                {SAMPLE_DASHBOARD_METRICS.scheduledCallbacks}
              </div>
              <div className="text-xs text-zinc-400 mt-1 font-medium">
                <span>Auto-Queued by Preference</span>
              </div>
            </div>

            {/* Metric 4 */}
            <div className="p-5 rounded-xl bg-zinc-950 border border-white/15">
              <div className="flex items-center justify-between text-zinc-400 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-white">No-Answer &amp; Busy</span>
                <PhoneMissed className="w-4 h-4 text-white" />
              </div>
              <div className="text-3xl font-black text-white font-mono">
                {SAMPLE_DASHBOARD_METRICS.noAnswerBusy}
              </div>
              <div className="text-xs text-zinc-400 mt-1 font-medium">
                <span>WhatsApp Fallback Dispatched</span>
              </div>
            </div>
          </div>

          {/* Table & Audio Player Grid */}
          <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-zinc-950">
            {/* Table */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-white" />
                  <h3 className="text-sm font-bold text-white">Recent Call Activity</h3>
                </div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-1 bg-black p-1 rounded-lg border border-white/15 text-xs">
                  {(['all', 'appointments', 'completed', 'callbacks'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`px-2.5 py-1 rounded-md capitalize font-semibold transition-colors ${
                        activeTab === tab
                          ? 'bg-white text-black font-bold'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {tab === 'all' ? 'All' : tab === 'appointments' ? 'Booked' : tab === 'completed' ? 'Resolved' : 'Callbacks'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto rounded-xl border border-white/10 bg-black">
                <table className="w-full text-left text-xs">
                  <thead className="bg-zinc-900 text-zinc-400 font-bold uppercase tracking-wider border-b border-white/10">
                    <tr>
                      <th className="py-3 px-4">Lead / Source</th>
                      <th className="py-3 px-3">Outcome Status</th>
                      <th className="py-3 px-3">Duration</th>
                      <th className="py-3 px-3">Recording</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredCalls.map((call) => {
                      const isSelected = playingCallId === call.id;
                      return (
                        <tr
                          key={call.id}
                          onClick={() => setPlayingCallId(call.id)}
                          className={`hover:bg-zinc-900 transition-colors cursor-pointer ${
                            isSelected ? 'bg-zinc-900' : ''
                          }`}
                        >
                          <td className="py-3 px-4">
                            <div className="font-bold text-white">{call.leadName}</div>
                            <div className="text-[11px] text-zinc-400 font-mono mt-0.5">{call.phone}</div>
                            <div className="text-[10px] text-zinc-500">{call.source}</div>
                          </td>

                          <td className="py-3 px-3">
                            <span className="inline-block px-2 py-0.5 rounded text-[11px] font-bold border border-white/20 bg-zinc-900 text-white">
                              {call.status}
                            </span>
                            <p className="text-[11px] text-zinc-400 mt-1 max-w-[200px] truncate">
                              {call.outcome}
                            </p>
                          </td>

                          <td className="py-3 px-3 font-mono text-white font-semibold">
                            {call.duration}
                            <span className="block text-[10px] text-zinc-500 font-normal">{call.timestamp}</span>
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
                                    ? 'bg-white text-black border-white'
                                    : 'bg-zinc-900 hover:bg-zinc-800 text-white border-white/15'
                                }`}
                                title="Play call recording"
                              >
                                {isSelected && isPlaying ? (
                                  <Pause className="w-3.5 h-3.5 text-black" />
                                ) : (
                                  <Play className="w-3.5 h-3.5" />
                                )}
                              </button>
                            ) : (
                              <span className="text-[10px] text-zinc-500 font-mono">No audio</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Status Distribution */}
              <div className="p-4 rounded-xl bg-black border border-white/15 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">Lead Status Distribution</span>
                  <span className="text-zinc-400 font-mono">1,842 Analyzed Leads</span>
                </div>
                <div className="h-3 rounded-full bg-zinc-800 flex overflow-hidden">
                  <div style={{ width: '68%' }} className="bg-white" title="AI Resolved (68%)"></div>
                  <div style={{ width: '14%' }} className="bg-zinc-400" title="Appointments (14%)"></div>
                  <div style={{ width: '12%' }} className="bg-zinc-600" title="Callbacks (12%)"></div>
                  <div style={{ width: '6%' }} className="bg-zinc-700" title="Unanswered (6%)"></div>
                </div>
                <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-1 font-medium">
                  <span>AI Resolved (68%)</span>
                  <span>Booked (14%)</span>
                  <span>Callbacks (12%)</span>
                  <span>Fallback (6%)</span>
                </div>
              </div>
            </div>

            {/* Audio Recording & Transcript Player */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-5 rounded-xl bg-black border border-white/15 space-y-4 shadow-sm">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-white" />
                    <span className="text-xs font-bold text-white uppercase tracking-wider">Audio Audit Telemetry</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white text-black font-bold">
                    {activeCall.id}
                  </span>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-white text-sm">{activeCall.leadName}</h4>
                    <span className="text-xs font-mono font-bold text-zinc-300">{activeCall.duration}</span>
                  </div>
                  <p className="text-xs text-zinc-400 font-mono mt-0.5">{activeCall.phone}</p>
                </div>

                {/* Player Controls */}
                <div className="p-4 rounded-xl bg-zinc-900 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => togglePlayAudio(activeCall.id)}
                        className="w-10 h-10 rounded-full bg-white hover:bg-zinc-200 flex items-center justify-center text-black transition-all"
                        aria-label={isPlaying ? 'Pause' : 'Play'}
                      >
                        {isPlaying ? <Pause className="w-5 h-5 text-black" /> : <Play className="w-5 h-5 ml-0.5 text-black" />}
                      </button>
                      <div className="text-xs font-mono font-bold text-white">
                        {isPlaying ? '01:42' : '00:00'} <span className="text-zinc-500 font-normal">/ {activeCall.duration}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-[11px] font-mono">
                      {[1.0, 1.25, 1.5].map((speed) => (
                        <button
                          key={speed}
                          type="button"
                          onClick={() => setPlaybackSpeed(speed)}
                          className={`px-2 py-0.5 rounded font-bold transition-colors ${
                            playbackSpeed === speed
                              ? 'bg-white text-black'
                              : 'bg-zinc-800 text-zinc-300 border border-white/15'
                          }`}
                        >
                          {speed}x
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Waveform */}
                  <div className="flex items-center gap-1 h-10 px-2 py-1 bg-black rounded-lg border border-white/10 justify-between">
                    {[14, 28, 20, 36, 18, 42, 24, 32, 16, 38, 22, 45, 28, 18, 30, 22, 34, 16, 26, 38, 20, 30].map(
                      (h, idx) => (
                        <span
                          key={idx}
                          style={{ height: `${h}px` }}
                          className={`w-1 rounded-full transition-all duration-300 ${
                            isPlaying ? 'bg-white animate-pulse' : 'bg-zinc-700'
                          }`}
                        />
                      )
                    )}
                  </div>
                </div>

                {/* Transcript */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5 text-white" />
                      Synchronized Transcript
                    </span>
                    <span className="font-mono text-[10px] text-zinc-400">Sentiment: High Intent</span>
                  </div>

                  <div className="p-3 rounded-lg bg-zinc-900 border border-white/10 space-y-2.5 max-h-48 overflow-y-auto text-xs leading-relaxed">
                    <div className="p-2 rounded bg-black border border-white/10">
                      <span className="text-white font-bold block mb-0.5">🤖 DevDoes AI Agent (00:03):</span>
                      <p className="text-zinc-300">
                        "Hello Rajesh garu, thank you for submitting your enquiry for the Whitefield 3BHK project on our website. Are you available for a brief site visit this weekend?"
                      </p>
                    </div>

                    <div className="p-2 rounded bg-zinc-950 border border-white/10">
                      <span className="text-white font-bold block mb-0.5">👤 Lead (Rajesh) (00:28):</span>
                      <p className="text-zinc-200">
                        "Yes, Saturday afternoon around 11:30 AM would be great. Can you also send me the floor plan brochure?"
                      </p>
                    </div>

                    <div className="p-2 rounded bg-black border border-white/10">
                      <span className="text-white font-bold block mb-0.5">🤖 DevDoes AI Agent (00:46):</span>
                      <p className="text-zinc-300">
                        "Certainly! I have scheduled your site visit for Saturday at 11:30 AM with our project specialist. I am also sending the brochure and location pin immediately to your WhatsApp."
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-zinc-900 border border-white/15 flex items-center gap-2 text-xs text-white font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                  <span>Action: Calendar confirmed &amp; WhatsApp message delivered.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
