export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: '1. What is DevDoes AI Calling CRM?',
    answer:
      'DevDoes AI Calling CRM is an automated lead follow-up and conversation intelligence platform. It connects with your website or lead generation sources to instantly trigger natural AI voice calls, send automated WhatsApp follow-ups, qualify customer requirements, and schedule appointments directly into your calendar without requiring manual dialing.',
  },
  {
    id: 'faq-2',
    question: '2. How does automatic AI calling work?',
    answer:
      'When an enquiry is submitted on your website or intake webhook, DevDoes receives the lead information and initiates an outbound AI voice call within seconds. The conversational AI greets the lead, answers their specific questions using your configured business knowledge base, captures key qualification details, and offers to schedule an appointment or callback.',
  },
  {
    id: 'faq-3',
    question: '3. Can it call leads from my website contact form?',
    answer:
      'Yes. DevDoes provides webhook endpoints and integration connectors for standard website contact forms, landing page builders, custom web apps, and CRM webhooks. As soon as a user clicks submit with their phone number, the calling workflow can be triggered automatically or on a set delay.',
  },
  {
    id: 'faq-4',
    question: '4. Does it support WhatsApp follow-ups?',
    answer:
      'Yes. Following the call (or in situations where the lead is busy or does not answer), DevDoes can automatically dispatch a tailored WhatsApp message containing appointment links, brochures, or follow-up questions directly to the prospect’s phone.',
  },
  {
    id: 'faq-5',
    question: '5. Can the AI schedule appointments?',
    answer:
      'Yes. The AI voice agent understands spoken dates, preferred time slots, and availability. It can lock in a proposed consultation slot or site visit, sync with your scheduling calendar, and dispatch confirmation details via SMS/WhatsApp.',
  },
  {
    id: 'faq-6',
    question: '6. Can I track call recordings and results?',
    answer:
      'Yes. Every call session maintains a complete audit trail in your client dashboard, including duration, call outcome tags (e.g., Appointment Booked, Follow-up Required, Not Interested, Busy), full spoken transcripts, and available audio recordings for quality assurance.',
  },
  {
    id: 'faq-7',
    question: '7. Can each business use its own WhatsApp number?',
    answer:
      'Yes. DevDoes supports connecting your dedicated WhatsApp Business Account (WABA) or approved phone numbers so that all outgoing messages and follow-up threads appear under your business brand identity.',
  },
  {
    id: 'faq-8',
    question: '8. Is the platform suitable for multiple branches or teams?',
    answer:
      'Yes. The architecture supports multi-client and multi-branch tenancy. Agencies, franchise networks, and multi-team organizations can isolate data into dedicated workspaces with role-based access control and unified administrative management.',
  },
  {
    id: 'faq-9',
    question: '9. How can I request a demo?',
    answer:
      'You can request a free consultation and personalized product walkthrough by filling out the demo enquiry form on this page. Our team reviews your business requirements, workflow goals, and sets up a live demonstration suited to your industry.',
  },
  {
    id: 'faq-10',
    question: '10. What information is needed to get started?',
    answer:
      'To get started with an initial setup, you will need your business details, common customer FAQs or service sheets (to train the conversational voice model), your preferred calling hours, and your designated team notification channels.',
  },
];

export const PROBLEM_CARDS = [
  {
    id: 'unanswered',
    title: 'Website Enquiries Remain Unanswered',
    description:
      'Over 67% of inbound website leads go unanswered during evenings, weekends, or peak staff hours when sales reps are occupied.',
    icon: 'PhoneOff',
    impact: 'Leads go cold within 5 minutes',
  },
  {
    id: 'slow-response',
    title: 'Sales Teams Take Too Long to Contact Leads',
    description:
      'The average business response time to a new website lead is over 42 hours, by which point the prospect has already contacted a competitor.',
    icon: 'ClockAlert',
    impact: '7x drop in qualification after 1 hour',
  },
  {
    id: 'manual-dialing',
    title: 'Manual Follow-Ups Consume Valuable Time',
    description:
      'Reps spend up to 4 hours daily manually dialing numbers, listening to ringing tones, navigating voicemails, and typing repetitive notes.',
    icon: 'Repeat',
    impact: 'High employee burnout & low outreach',
  },
  {
    id: 'missed-appointments',
    title: 'Appointments Are Missed or Poorly Tracked',
    description:
      'Without immediate calendar locks and automated reminders, scheduled consultations suffer from double bookings and high no-show rates.',
    icon: 'CalendarX',
    impact: 'Up to 35% consultation no-shows',
  },
  {
    id: 'no-visibility',
    title: 'Businesses Lack Visibility into Lead Conversations',
    description:
      'Managers often have no recordings, no standardized qualification criteria, and no structured reporting on why leads dropped off.',
    icon: 'EyeOff',
    impact: 'Blind spots in sales conversion pipeline',
  },
];

export const SOLUTION_CAPABILITIES = [
  {
    id: 'auto-voice',
    title: 'Instant Autonomous Voice Calling',
    description:
      'Automatically triggers an outbound AI voice call to the lead within seconds of their website enquiry submission, reaching them while interest is highest.',
    tag: 'Instant Outreach',
  },
  {
    id: 'kb-answers',
    title: 'Contextual Business Q&A',
    description:
      'Equipped with your business knowledge base to answer service questions, pricing ranges, opening hours, and location queries accurately.',
    tag: 'Trained on Your Info',
  },
  {
    id: 'outcome-capture',
    title: 'Capture Lead Responses & Intent',
    description:
      'Intelligently recognizes customer intent, budgetary readiness, urgency, and specific requests, categorizing outcomes with high precision.',
    tag: 'Structured Qualification',
  },
  {
    id: 'appointment-scheduling',
    title: 'Smart Appointment & Callback Scheduling',
    description:
      'Proposes and confirms appointment slots, books calendar events, or logs specific callback times based on customer preference.',
    tag: 'Calendar Synchronization',
  },
  {
    id: 'whatsapp-automation',
    title: 'Configured WhatsApp Follow-Ups',
    description:
      'Sends instant follow-up confirmations, booking links, or brochures using your company’s verified WhatsApp business number.',
    tag: 'Multi-Channel Touchpoint',
  },
  {
    id: 'centralized-dashboard',
    title: 'Centralized Records & Intelligence',
    description:
      'Stores audio recordings, full conversational transcripts, timeline milestones, and performance metrics in an intuitive dashboard.',
    tag: 'Complete Telemetry',
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Capture the Lead',
    tagline: 'Inbound Submission',
    description:
      'A potential customer submits an enquiry on your website, landing page, or intake portal with their contact details.',
    highlight: 'Webhook or form integration triggers instantly',
  },
  {
    step: '02',
    title: 'AI Calls Automatically',
    tagline: 'Autonomous Outreach',
    description:
      'DevDoes initiates an outbound AI voice call to the lead in seconds, introducing your business with natural speech.',
    highlight: 'Reaches the customer within prime response window',
  },
  {
    step: '03',
    title: 'Follow Up and Schedule',
    tagline: 'Intelligent Dialogue',
    description:
      'The AI answers questions, qualifies requirements, schedules an appointment, or triggers a WhatsApp follow-up if unavailable.',
    highlight: 'Books appointments & sends instant WhatsApp confirmations',
  },
  {
    step: '04',
    title: 'Track Everything',
    tagline: 'Visibility & Analytics',
    description:
      'Your team reviews call outcomes, audio recordings, synced calendar bookings, and lead timelines in a unified dashboard.',
    highlight: 'Transparent conversion logs & actionable insights',
  },
];

export const KEY_FEATURES = [
  {
    id: 'voice-calling',
    title: 'AI Voice Calling',
    summary:
      'Automate lead calls and handle common enquiries using a configured AI calling workflow with human-like latency and natural inflection.',
    icon: 'BotMessageSquare',
    badges: ['Ultra-low Latency', 'Natural Voice', 'Custom Prompts'],
  },
  {
    id: 'whatsapp-followups',
    title: 'WhatsApp Follow-Ups',
    summary:
      'Support automated follow-up messages through the client’s configured WhatsApp business number with brochures, confirmations, and reminders.',
    icon: 'MessageCircle',
    badges: ['Verified WABA', 'Dynamic Templates', 'Rich Media'],
  },
  {
    id: 'appointment-scheduling',
    title: 'Appointment Scheduling',
    summary:
      'Organize appointment requests and scheduled callbacks with calendar integration, conflict prevention, and time zone management.',
    icon: 'CalendarCheck2',
    badges: ['Direct Calendar Sync', 'Callback Queues', 'Timezone Aware'],
  },
  {
    id: 'call-recordings',
    title: 'Call Recordings and History',
    summary:
      'Review available call recordings, outcomes, sentiment signals, and timestamped transcripts to maintain high quality across all interactions.',
    icon: 'FileAudio',
    badges: ['Audio Waveform', 'Timestamped Transcripts', 'Full Audit Trail'],
  },
  {
    id: 'lead-reports',
    title: 'Lead Management and Reports',
    summary:
      'Monitor lead statuses, call attempts, resolution rates, and performance reports to optimize qualification funnels.',
    icon: 'BarChart3',
    badges: ['Funnel Analytics', 'Attempt Tracking', 'Conversion Metrics'],
  },
  {
    id: 'multi-client',
    title: 'Multi-Client Management',
    summary:
      'Provide separate client workspaces with an independent admin portal for client management, branch permissions, and usage tracking.',
    icon: 'Layers',
    badges: ['Tenant Isolation', 'Role Permissions', 'Agency Ready'],
  },
];

export const INDUSTRIES = [
  {
    id: 'real-estate',
    title: 'Real Estate & Property',
    icon: 'Building2',
    problemSolved: 'Property portal leads cooling down before agent follow-up',
    workflowDescription:
      'Automatically connect with property enquiries, qualify budgets and location preferences, and schedule site visits to help sales teams convert prospects faster.',
    tags: ['Lead Qualification', 'Site Visit Booking', 'Instant Follow-ups'],
  },
  {
    id: 'healthcare',
    title: 'Hospitals & Healthcare',
    icon: 'HeartPulse',
    problemSolved: 'Missed patient enquiries & high no-show consultation rates',
    workflowDescription:
      'Handle patient enquiries, assist with department selection, and schedule appointments efficiently while reducing the workload on front-desk teams.',
    tags: ['Patient Booking', 'Department Routing', 'Appointment Reminders'],
  },
  {
    id: 'education',
    title: 'Education & Training',
    icon: 'GraduationCap',
    problemSolved: 'Manual counseling queues & slow student admission follow-ups',
    workflowDescription:
      'Follow up with prospective students, answer course enquiries, share batch information, and schedule counselling sessions to support admissions.',
    tags: ['Admissions Intake', 'Course Enquiries', 'Counselling Booking'],
  },
  {
    id: 'sales-support',
    title: 'Sales & Customer Support',
    icon: 'Headphones',
    problemSolved: 'SDR bandwidth strained by cold calls and repetitive lead vetting',
    workflowDescription:
      'Automate inbound calls, qualify prospects, and manage enquiry follow-ups while keeping call outcomes organized and synchronized with existing CRM systems.',
    tags: ['Inbound Calls', 'Lead Qualification', 'CRM Sync'],
  },
  {
    id: 'home-services',
    title: 'Home & Professional Services',
    icon: 'Wrench',
    problemSolved: 'Lost customer estimates & uncoordinated callback requests',
    workflowDescription:
      'Respond to service enquiries, understand customer requirements, coordinate estimate visits, and schedule callbacks to help service teams respond faster.',
    tags: ['Estimate Requests', 'Appointment Booking', 'Scheduled Callbacks'],
  },
  {
    id: 'other-lead-driven',
    title: 'Other Lead-Driven Industries',
    icon: 'Sparkles',
    problemSolved: 'Delayed outreach across digital marketing ad campaigns',
    workflowDescription:
      'Adapt AI calling workflows for dealerships, financial services, event registrations, fitness businesses, and other organizations that depend on timely customer follow-ups.',
    tags: ['Custom Workflows', 'Lead Follow-ups', 'Flexible Integration'],
  },
];

export const BENEFITS = [
  {
    title: 'Faster Lead Response',
    description:
      'Reach prospects while their intent is peak. Calling within seconds drastically elevates conversation rates compared to next-day outreach.',
    stat: 'Sub-Minute',
    statLabel: 'Average Contact Time',
  },
  {
    title: 'Reduced Manual Follow-Up Work',
    description:
      'Free your sales and front-desk team from repetitive dialing, busy signals, and voicemails so they can focus on high-value consultations.',
    stat: '70%+',
    statLabel: 'Routine Work Automated',
  },
  {
    title: 'More Organized Appointment Handling',
    description:
      'Systematic appointment locking and instant multi-channel confirmations minimize misunderstandings and scheduling conflicts.',
    stat: 'Synchronized',
    statLabel: 'Direct Calendar Locks',
  },
  {
    title: 'Better Visibility into Conversations',
    description:
      'Access every call outcome, transcript, and audio record to understand customer questions, objections, and operational bottlenecks.',
    stat: '100%',
    statLabel: 'Interaction Transparency',
  },
  {
    title: 'Centralized Reporting',
    description:
      'Review connected call rates, AI completion percentages, and lead pipeline milestones across every marketing source in one view.',
    stat: 'Real-Time',
    statLabel: 'Performance Telemetry',
  },
  {
    title: 'Scalable Multi-Client Approach',
    description:
      'Easily onboard multiple business locations, branches, or client accounts with isolated data environments and centralized management.',
    stat: 'Modular',
    statLabel: 'Multi-Workspace Design',
  },
];

// Sample data clearly identified for demonstration purposes
export const SAMPLE_DASHBOARD_METRICS = {
  totalCalls: '1,842',
  appointmentsBooked: '248',
  scheduledCallbacks: '112',
  noAnswerBusy: '42',
  resolutionRate: '77.4%',
  avgDuration: '4m 32s',
};

export const SAMPLE_RECENT_CALLS = [
  {
    id: 'C-9021',
    leadName: 'Rajesh K.',
    phone: '+91 98450 •••••',
    source: 'Website Enquiry Form',
    status: 'Appointment Booked',
    statusColor: 'emerald',
    duration: '4m 12s',
    outcome: 'Site visit booked for Thursday 11:30 AM',
    timestamp: 'Just now',
    hasAudio: true,
  },
  {
    id: 'C-9020',
    leadName: 'Dr. Anita S.',
    phone: '+91 94480 •••••',
    source: 'Clinic Consultation Form',
    status: 'AI Completed',
    statusColor: 'blue',
    duration: '3m 48s',
    outcome: 'Answered clinic timings and fee structure; sent WhatsApp brochure',
    timestamp: '14 mins ago',
    hasAudio: true,
  },
  {
    id: 'C-9019',
    leadName: 'Vikram Mehta',
    phone: '+91 98201 •••••',
    source: 'Google Ads Landing Page',
    status: 'Callback Scheduled',
    statusColor: 'amber',
    duration: '2m 15s',
    outcome: 'Lead requested callback today at 5:00 PM due to ongoing meeting',
    timestamp: '32 mins ago',
    hasAudio: true,
  },
  {
    id: 'C-9018',
    leadName: 'Kavitha R.',
    phone: '+91 97312 •••••',
    source: 'Training Admissions Form',
    status: 'Appointment Booked',
    statusColor: 'emerald',
    duration: '5m 04s',
    outcome: 'Counseling slot confirmed for Saturday batch',
    timestamp: '1 hour ago',
    hasAudio: true,
  },
  {
    id: 'C-9017',
    leadName: 'Arun Prakash',
    phone: '+91 99002 •••••',
    source: 'Real Estate Portal',
    status: 'No Answer / Busy',
    statusColor: 'rose',
    duration: '0m 45s',
    outcome: 'Unanswered (Attempt #1). Triggered automatic WhatsApp follow-up link.',
    timestamp: '2 hours ago',
    hasAudio: false,
  },
];
