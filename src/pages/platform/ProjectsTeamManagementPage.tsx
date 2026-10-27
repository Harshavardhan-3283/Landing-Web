import React, { useState } from 'react';
import { PlatformLayout } from './PlatformLayout';
import { 
  FolderKanban, 
  Bot, 
  ShieldCheck, 
  Layers, 
  Settings2, 
  Building, 
  CheckCircle2, 
  Users, 
  Lock, 
  Activity
} from 'lucide-react';
import { navigate } from '../../utils/router';

interface ProjectsTeamManagementPageProps {
  onOpenDemo?: () => void;
}

export const ProjectsTeamManagementPage: React.FC<ProjectsTeamManagementPageProps> = ({ onOpenDemo }) => {
  const [selectedRole, setSelectedRole] = useState<'admin' | 'manager' | 'operator'>('admin');

  const keyFeatures = [
    {
      title: 'Create and manage multiple projects',
      description: 'Spin up isolated workspaces for distinct client accounts, marketing campaigns, or regional franchise branches.',
      icon: FolderKanban,
    },
    {
      title: 'Configure AI agents for individual projects',
      description: 'Assign tailored voice prompts, unique phone numbers, and distinct qualification rules to each project workspace.',
      icon: Bot,
    },
    {
      title: 'Assign users and role-based permissions',
      description: 'Enforce strict principle-of-least-privilege with customizable Admin, Manager, and Operator access levels.',
      icon: ShieldCheck,
    },
    {
      title: 'Organize calling activity and appointments by project',
      description: 'Keep call recordings, customer leads, and calendar slots cleanly separated with no cross-contamination.',
      icon: Layers,
    },
    {
      title: 'Manage project-specific integrations and settings',
      description: 'Dedicated Webhook endpoints, Form API keys, and notification channels configured per workspace.',
      icon: Settings2,
    },
    {
      title: 'Support tenant-level separation for different client businesses',
      description: 'Provide agencies and multi-brand enterprises with safe, client-partitioned visibility and reporting.',
      icon: Building,
    },
  ];

  const projects = [
    {
      id: 'PRJ-BLR-01',
      name: 'Bangalore Luxury Real Estate',
      agent: 'Sarah (High-Value Property Specialist)',
      callsToday: '142 calls',
      concurrency: '4 / 10 lines active',
      status: 'Active',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    },
    {
      id: 'PRJ-MED-02',
      name: 'Apollo Dental & Health Consultation',
      agent: 'Dr. Assistant AI (Clinic Appointment Bot)',
      callsToday: '88 calls',
      concurrency: '2 / 5 lines active',
      status: 'Active',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    },
    {
      id: 'PRJ-EDT-03',
      name: 'Q4 Global Masters Admissions',
      agent: 'Counselor Voice AI (Course Eligibility)',
      callsToday: '210 calls',
      concurrency: '8 / 20 lines active',
      status: 'High Volume',
      statusColor: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
    },
  ];

  return (
    <PlatformLayout
      category="INTEGRATIONS & MANAGEMENT"
      title="Projects & Team Management"
      headline="Manage Multiple Projects from One Platform"
      description="Organize AI calling operations across business units, campaigns, services, or client projects. Control access for team members while keeping project information and customer records appropriately separated."
      ctaText="Explore Project Management"
      onCtaClick={() => navigate('/', '#demo-form')}
      onOpenDemo={onOpenDemo}
      prevPage={{ title: 'WhatsApp Follow-Ups', href: '/platform/whatsapp-follow-ups' }}
      nextPage={{ title: 'Usage & Billing', href: '/platform/usage-billing' }}
    >
      {/* Hero Visual: Project Management Dashboard Mockup */}
      <div className="mb-20">
        <div className="rounded-3xl border border-zinc-900 bg-zinc-950 p-6 sm:p-8 text-white shadow-2xl">
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between pb-6 border-b border-zinc-800 gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                <FolderKanban className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">DevDoes Multi-Tenant Project Command</h3>
                <span className="text-xs font-mono text-zinc-400">Enterprise Workspace: Kar Nipuna Group</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300">
                Tenant Isolation: Enforced
              </span>
              <button
                onClick={() => alert('Demo mockup: In live workspace, launches New Project modal.')}
                className="px-3.5 py-1.5 rounded-xl bg-white text-zinc-950 text-xs font-semibold hover:bg-zinc-100 cursor-pointer"
              >
                + New Project
              </button>
            </div>
          </div>

          {/* Project Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
            {projects.map((prj) => (
              <div
                key={prj.id}
                className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3 text-xs font-mono">
                    <span className="text-zinc-500">{prj.id}</span>
                    <span className={`px-2 py-0.5 rounded-full border text-[10px] ${prj.statusColor}`}>
                      {prj.status}
                    </span>
                  </div>

                  <h4 className="font-bold text-white text-sm mb-2">{prj.name}</h4>
                  <div className="flex items-center gap-1.5 text-xs text-zinc-400 mb-4">
                    <Bot className="w-3.5 h-3.5 text-zinc-300 shrink-0" />
                    <span className="truncate">{prj.agent}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-zinc-800/80 space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between text-zinc-400">
                    <span>Calling Volume:</span>
                    <span className="text-white font-medium">{prj.callsToday}</span>
                  </div>
                  <div className="flex justify-between text-zinc-400">
                    <span>Concurrency:</span>
                    <span className="text-emerald-400 font-medium">{prj.concurrency}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-zinc-800 flex items-center justify-between text-xs font-mono text-zinc-400">
            <span>3 Projects Configured • 0 Data Leakage</span>
            <span className="text-zinc-300">Tenant-level Data Partitioning Active</span>
          </div>
        </div>
      </div>

      {/* Team Management Section: Roles & Application Permissions */}
      <div className="mb-20 rounded-3xl border border-zinc-200 bg-zinc-50 p-6 sm:p-10">
        <div className="max-w-2xl mb-8">
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 font-semibold">Governance & Roles</span>
          <h2 className="text-2xl font-black text-zinc-950 mt-1">
            Role-Based Access Control (RBAC)
          </h2>
          <p className="text-sm text-zinc-600 mt-2">
            Select an organizational role below to inspect calibrated permissions matching actual platform capabilities.
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div className="flex items-center gap-2 mb-6">
          {(['admin', 'manager', 'operator'] as const).map((r) => (
            <button
              key={r}
              onClick={() => setSelectedRole(r)}
              className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                selectedRole === r
                  ? 'bg-zinc-950 text-white shadow-sm'
                  : 'bg-white text-zinc-600 border border-zinc-200 hover:border-zinc-400'
              }`}
            >
              {r === 'admin' ? 'Organization Admin' : r === 'manager' ? 'Project Manager' : 'Call Center Operator'}
            </button>
          ))}
        </div>

        {/* Role Capabilities Table */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-zinc-100 mb-4">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-zinc-900" />
              <h3 className="font-bold text-zinc-950 text-sm capitalize">{selectedRole} Permissions Scope</h3>
            </div>
            <span className="text-xs font-mono text-zinc-400">Enforced by JWT Authentication</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
            <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200">
              <div className="font-bold text-zinc-900 mb-2">Workspace & Billing</div>
              <ul className="space-y-1.5 text-zinc-600">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className={`w-3.5 h-3.5 ${selectedRole === 'admin' ? 'text-emerald-600' : 'text-zinc-300'}`} />
                  <span>Manage Subscriptions & Invoices</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className={`w-3.5 h-3.5 ${selectedRole === 'admin' ? 'text-emerald-600' : 'text-zinc-300'}`} />
                  <span>Create / Archive Projects</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className={`w-3.5 h-3.5 ${selectedRole !== 'operator' ? 'text-emerald-600' : 'text-zinc-300'}`} />
                  <span>Manage API Credentials</span>
                </li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200">
              <div className="font-bold text-zinc-900 mb-2">Agent & Prompt Setup</div>
              <ul className="space-y-1.5 text-zinc-600">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className={`w-3.5 h-3.5 ${selectedRole !== 'operator' ? 'text-emerald-600' : 'text-zinc-300'}`} />
                  <span>Edit Business Instructions</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className={`w-3.5 h-3.5 ${selectedRole !== 'operator' ? 'text-emerald-600' : 'text-zinc-300'}`} />
                  <span>Configure Dialing Schedules</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className={`w-3.5 h-3.5 ${selectedRole !== 'operator' ? 'text-emerald-600' : 'text-zinc-300'}`} />
                  <span>Set Concurrency Limits</span>
                </li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200">
              <div className="font-bold text-zinc-900 mb-2">Call Records & Logs</div>
              <ul className="space-y-1.5 text-zinc-600">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>View Call Dispositions</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Listen to Recordings</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Inspect Transcripts & Notes</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Visual: Project Configuration & User Permissions Architecture */}
      <div className="mb-20 rounded-3xl border border-zinc-900 bg-zinc-950 p-6 sm:p-10 text-white">
        <div className="max-w-2xl mb-8">
          <div className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-1">Architecture</div>
          <h2 className="text-2xl font-black text-white">
            How Project Config & User Permissions Work Together
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800">
            <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center mb-4">
              <Users className="w-5 h-5 text-white" />
            </div>
            <h4 className="font-bold text-white text-base mb-1">1. User Assignment</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Team members are invited with designated roles. A user can be assigned to one or multiple projects simultaneously.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800">
            <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center mb-4">
              <Lock className="w-5 h-5 text-white" />
            </div>
            <h4 className="font-bold text-white text-base mb-1">2. Boundary Enforcement</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Strict isolation policies prevent users assigned to Project A from viewing leads, recordings, or credentials belonging to Project B.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800">
            <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center mb-4">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <h4 className="font-bold text-white text-base mb-1">3. Audited Execution</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Configuration revisions, instruction edits, and bulk dialing triggers are logged with the initiating user's ID and timestamp.
            </p>
          </div>
        </div>
      </div>

      {/* 6 Key Features Grid */}
      <div className="mb-12">
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-1">Key Features</div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-950">
            Multi-Project Management Capabilities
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
                <div className="text-xs font-mono font-bold text-zinc-400 mb-1">Capability 0{idx + 1}</div>
                <h3 className="text-base font-bold text-zinc-950 mb-2 leading-snug">{feat.title}</h3>
                <p className="text-xs text-zinc-600 leading-relaxed">{feat.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </PlatformLayout>
  );
};
