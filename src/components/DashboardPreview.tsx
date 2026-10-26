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
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { SAMPLE_DASHBOARD_METRICS, SAMPLE_RECENT_CALLS } from '../data/siteContent';
import { getAppUrl, getSignupUrl, getLoginUrl } from '../utils/aiToolUrls';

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
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-xs font-bold text-blue-400 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Operations Telemetry</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Everything You Need to{' '}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-emerald-400 bg-clip-text text-transparent">
              Track Your Leads.
            </span>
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
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              </div>
              <div className="h-4 w-px bg-zinc-800 mx-1"></div>
              <span className="text-xs font-bold text-white tracking-wide">
                DevDoes Client Portal
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-blue-300 font-mono">
                Workspace: Prime Properties Ltd.
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-mono font-bold bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Telephony Active
              </span>
              <a
                href={getAppUrl()}
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 px-3 py-1 rounded-md transition-colors shadow-sm"
              >
                <span>Launch Tool</span>
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Demonstration Notice */}
          <div className="px-6 py-2.5 bg-blue-950/30 border-b border-blue-500/20 flex items-center justify-between text-xs text-blue-200 font-medium">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-blue-400 shrink-0" />
              <span>
                <strong>Demonstration Preview:</strong> Metrics and call records shown below illustrate the dashboard interface using realistic sample data.
              </span>
            </div>
            <span className="text-[10px] uppercase font-mono tracking-wider text-blue-300/80 hidden sm:inline">
              Sample Model v2.4
            </span>
          </div>

          {/* Metric Cards Row with Priority Colors */}
          <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-black border-b border-white/10">
            {/* Metric 1: Blue */}
            <div className="p-5 rounded-xl bg-zinc-950 border border-blue-500/20 shadow-sm">
              <div className="flex items-center justify-between text-zinc-400 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-400">Total Calls</span>
                <PhoneCall className="w-4 h-4 text-blue-400" />
              </div>
              <div className="text-3xl font-black text-white font-mono">
                {SAMPLE_DASHBOARD_METRICS.totalCalls}
              </div>
              <div className="text-xs text-zinc-400 mt-1 font-medium">
                <span className="text-blue-300 font-semibold">1,800 Connected</span> • <span>42 Unanswered</span>
              </div>
            </div>

            {/* Metric 2: Emerald Green */}
            <div className="p-5 rounded-xl bg-zinc-950 border border-emerald-500/20 shadow-sm">
              <div className="flex items-center justify-between text-zinc-400 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Appointments Booked</span>
                <CalendarCheck className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-3xl font-black text-emerald-400 font-mono">
                {SAMPLE_DASHBOARD_METRICS.appointmentsBooked}
              </div>
              <div className="text-xs text-zinc-400 mt-1 font-medium">
                <span className="text-emerald-300 font-semibold">Direct Calendar Sync</span> • <span>0 Conflicts</span>
              </div>
            </div>

            {/* Metric 3: Amber */}
            <div className="p-5 rounded-xl bg-zinc-950 border border-amber-500/20 shadow-sm">
              <div className="flex items-center justify-between text-zinc-400 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">Scheduled Callbacks</span>
                <PhoneForwarded className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-3xl font-black text-amber-400 font-mono">
                {SAMPLE_DASHBOARD_METRICS.scheduledCallbacks}
              </div>
              <div className="text-xs text-zinc-400 mt-1 font-medium">
                <span className="text-amber-300 font-semibold">Auto-Queued by Preference</span>
              </div>
            </div>

            {/* Metric 4: Rose */}
            <div className="p-5 rounded-xl bg-zinc-950 border border-rose-500/20 shadow-sm">
              <div className="flex items-center justify-between text-zinc-400 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-400">No-Answer &amp; Busy</span>
                <PhoneMissed className="w-4 h-4 text-rose-400" />
              </div>
              <div className="text-3xl font-black text-rose-400 font-mono">
                {SAMPLE_DASHBOARD_METRICS.noAnswerBusy}
              </div>
              <div className="text-xs text-zinc-400 mt-1 font-medium">
                <span className="text-rose-300 font-semibold">WhatsApp Fallback Dispatched</span>
              </div>
            </div>
          </div>

          {/* Table & Audio Player Grid */}
          <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-zinc-950">
            {/* Table */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-blue-400" />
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
                          ? 'bg-blue-600 text-white font-bold shadow-sm'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {tab === 'all' ? 'All' : tab === 'appointments' ? 'Booked' : tab === 'completed' ? 'Resolved' : 'Callbacks'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Table with Status Badges */}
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
                            isSelected ? 'bg-blue-950/20' : ''
                          }`}
                        >
                          <td className="py-3 px-4">
                            <div className="font-bold text-white">{call.leadName}</div>
                            <div className="text-[11px] text-zinc-400 font-mono mt-0.5">{call.phone}</div>
                            <div className="text-[10px] text-zinc-500">{call.source}</div>
                          </td>

                          <td className="py-3 px-3">
                            <span
                              className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold border ${
                                call.statusColor === 'emerald'
                                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                                  : call.statusColor === 'blue'
                                  ? 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                                  : call.statusColor === 'amber'
                                  ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                                  : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                              }`}
                            >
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
                                    ? 'bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-500/30'
                                    : 'bg-zinc-900 hover:bg-zinc-800 text-blue-300 border-white/15'
                                }`}
                                title="Play call recording"
                              >
                                {isSelected && isPlaying ? (
                                  <Pause className="w-3.5 h-3.5 text-white" />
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
                  <div style={{ width: '68%' }} className="bg-blue-500" title="AI Resolved (68%)"></div>
                  <div style={{ width: '14%' }} className="bg-emerald-500" title="Appointments (14%)"></div>
                  <div style={{ width: '12%' }} className="bg-amber-500" title="Callbacks (12%)"></div>
                  <div style={{ width: '6%' }} className="bg-rose-500" title="Unanswered (6%)"></div>
                </div>
                <div className="flex items-center justify-between text-[11px] text-zinc-300 pt-1 font-medium font-mono">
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

            {/* Audio Recording & Transcript Player */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-5 rounded-xl bg-black border border-blue-500/30 space-y-4 shadow-sm">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-blue-400" />
                    <span className="text-xs font-bold text-white uppercase tracking-wider">Audio Audit Telemetry</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/30 font-bold">
                    {activeCall.id}
                  </span>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-white text-sm">{activeCall.leadName}</h4>
                    <span className="text-xs font-mono font-bold text-blue-400">{activeCall.duration}</span>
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
                        className="w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-500 flex items-center justify-center text-white transition-all shadow-md shadow-blue-500/30"
                        aria-label={isPlaying ? 'Pause' : 'Play'}
                      >
                        {isPlaying ? <Pause className="w-5 h-5 text-white" /> : <Play className="w-5 h-5 ml-0.5 text-white" />}
                      </button>
                      <div className="text-xs font-mono font-bold text-white">
                        {isPlaying ? '01:42' : '00:00'} <span className="text-zinc-400 font-normal">/ {activeCall.duration}</span>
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
                              ? 'bg-blue-600 text-white'
                              : 'bg-zinc-800 text-zinc-300 border border-white/15'
                          }`}
                        >
                          {speed}x
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Waveform with cyan/blue gradient */}
                  <div className="flex items-center gap-1 h-10 px-2 py-1 bg-black rounded-lg border border-white/10 justify-between">
                    {[14, 28, 20, 36, 18, 42, 24, 32, 16, 38, 22, 45, 28, 18, 30, 22, 34, 16, 26, 38, 20, 30].map(
                      (h, idx) => (
                        <span
                          key={idx}
                          style={{ height: `${h}px` }}
                          className={`w-1 rounded-full transition-all duration-300 ${
                            isPlaying
                              ? 'bg-gradient-to-t from-blue-500 to-cyan-400 animate-pulse'
                              : 'bg-zinc-700'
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
                      <FileText className="w-3.5 h-3.5 text-blue-400" />
                      Synchronized Transcript
                    </span>
                    <span className="font-mono text-[10px] text-emerald-400 font-semibold">Sentiment: High Intent</span>
                  </div>

                  <div className="p-3 rounded-lg bg-zinc-900 border border-white/10 space-y-2.5 max-h-48 overflow-y-auto text-xs leading-relaxed">
                    <div className="p-2 rounded bg-black border border-blue-500/20">
                      <span className="text-blue-400 font-bold block mb-0.5">🤖 DevDoes AI Agent (00:03):</span>
                      <p className="text-zinc-300">
                        "Hello Rajesh garu, thank you for submitting your enquiry for the Whitefield 3BHK project on our website. Are you available for a brief site visit this weekend?"
                      </p>
                    </div>

                    <div className="p-2 rounded bg-zinc-950 border border-emerald-500/20">
                      <span className="text-emerald-400 font-bold block mb-0.5">👤 Lead (Rajesh) (00:28):</span>
                      <p className="text-zinc-200">
                        "Yes, Saturday afternoon around 11:30 AM would be great. Can you also send me the floor plan brochure?"
                      </p>
                    </div>

                    <div className="p-2 rounded bg-black border border-blue-500/20">
                      <span className="text-blue-400 font-bold block mb-0.5">🤖 DevDoes AI Agent (00:46):</span>
                      <p className="text-zinc-300">
                        "Certainly! I have scheduled your site visit for Saturday at 11:30 AM with our project specialist. I am also sending the brochure and location pin immediately to your WhatsApp."
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-2 text-xs text-emerald-300 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Action: Calendar confirmed &amp; WhatsApp message delivered.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA under Dashboard Preview */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <a
            href={getSignupUrl()}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-black bg-white hover:bg-zinc-200 transition-all shadow-lg active:scale-[0.99] cursor-pointer"
          >
            <span>Try AI Calling Now — Free Account</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href={getLoginUrl()}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold text-zinc-300 hover:text-white bg-zinc-900 border border-white/10 hover:border-white/30 transition-all cursor-pointer"
          >
            <span>Existing User? Sign In &rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
};
