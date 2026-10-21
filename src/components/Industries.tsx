import React, { useState } from 'react';
import {
  HeartPulse,
  Building2,
  GraduationCap,
  Headphones,
  Wrench,
  Sparkles,
  ArrowRight,
  User,
  Building,
  Phone,
  Mail,
  PhoneCall,
  ChevronDown,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { INDUSTRIES } from '../data/siteContent';
import type { FormErrors } from '../types';

const industryIcons = {
  HeartPulse: HeartPulse,
  Building2: Building2,
  GraduationCap: GraduationCap,
  Headphones: Headphones,
  Wrench: Wrench,
  Sparkles: Sparkles,
};

const industryStyles: Record<
  string,
  {
    iconBg: string;
    iconText: string;
  }
> = {
  'real-estate': {
    iconBg: 'bg-blue-500/10 border border-blue-500/20',
    iconText: 'text-blue-600',
  },
  healthcare: {
    iconBg: 'bg-teal-500/10 border border-teal-500/20',
    iconText: 'text-teal-600',
  },
  education: {
    iconBg: 'bg-violet-500/10 border border-violet-500/20',
    iconText: 'text-violet-600',
  },
  'sales-support': {
    iconBg: 'bg-amber-500/10 border border-amber-500/20',
    iconText: 'text-amber-600',
  },
  'home-services': {
    iconBg: 'bg-rose-500/10 border border-rose-500/20',
    iconText: 'text-rose-600',
  },
  'service-businesses': {
    iconBg: 'bg-rose-500/10 border border-rose-500/20',
    iconText: 'text-rose-600',
  },
  'other-lead-driven': {
    iconBg: 'bg-cyan-500/10 border border-cyan-500/20',
    iconText: 'text-cyan-600',
  },
};

interface IndustriesProps {
  onOpenDemo?: () => void;
  onOpenPrivacy?: () => void;
}

export const Industries: React.FC<IndustriesProps> = ({ onOpenDemo, onOpenPrivacy }) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    businessName: '',
    mobileNumber: '',
    businessEmail: '',
    callingRequirements: 'Inbound Calling',
    interestedIn: '',
    consent: false,
    _hp_company: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<boolean>(false);
  const [confirmedEnquiryId, setConfirmedEnquiryId] = useState<string>('');
  const [apiErrorMessage, setApiErrorMessage] = useState<string | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const target = e.target;
    const { name, value } = target;
    if (target.type === 'checkbox') {
      const checked = (target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    setApiErrorMessage(null);
  };

  const validateForm = (): boolean => {
    const errs: FormErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      errs.fullName = 'Full Name is required.';
    }

    if (!formData.businessName.trim() || formData.businessName.trim().length < 2) {
      errs.businessName = 'Business Name is required.';
    }

    const digitsOnly = formData.mobileNumber.replace(/\D/g, '');
    if (!formData.mobileNumber.trim() || digitsOnly.length < 7 || digitsOnly.length > 16) {
      errs.mobileNumber = 'Valid mobile number required.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!formData.businessEmail.trim() || !emailRegex.test(formData.businessEmail.trim())) {
      errs.businessEmail = 'Valid business email required.';
    }

    if (!formData.callingRequirements) {
      errs.callingRequirements = 'Please select calling requirements.';
    }

    if (!formData.interestedIn || formData.interestedIn.trim().length < 2) {
      errs.description = 'Please describe what you are interested in.';
    }

    if (!formData.consent) {
      errs.consent = 'You must agree before submitting.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiErrorMessage(null);

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          businessName: formData.businessName,
          mobileNumber: formData.mobileNumber,
          workEmail: formData.businessEmail,
          callingRequirements: formData.callingRequirements,
          description: formData.interestedIn,
          additionalRequirements: formData.interestedIn,
          interestedServices: [formData.callingRequirements],
          industry: 'Industry Funnel',
          preferredContact: 'WhatsApp',
          consent: formData.consent,
          _hp_company: formData._hp_company,
          sourcePage: window.location.href,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        if (data.details) {
          setErrors(data.details);
        }
        throw new Error(data.error || 'Failed to submit demo request. Please try again.');
      }

      setConfirmedEnquiryId(data.enquiryId || 'DEMO-RECEIVED');
      setSubmissionSuccess(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to submit enquiry. Please try again.';
      setApiErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmissionSuccess(false);
    setConfirmedEnquiryId('');
    setFormData({
      fullName: '',
      businessName: '',
      mobileNumber: '',
      businessEmail: '',
      callingRequirements: 'Inbound Calling',
      interestedIn: '',
      consent: false,
      _hp_company: '',
    });
    setErrors({});
  };

  const handleIndustrySelect = (indTitle: string) => {
    setFormData((prev) => ({
      ...prev,
      interestedIn: prev.interestedIn ? `${prev.interestedIn} | Industry: ${indTitle}` : `Industry: ${indTitle}`,
    }));
    if (onOpenDemo) {
      onOpenDemo();
    } else {
      const input = document.getElementById('fullName');
      if (input) {
        input.focus();
      }
    }
  };

  return (
    <section id="industries" className="pt-8 sm:pt-12 pb-14 sm:pb-20 bg-white text-black relative border-t border-black/10 overflow-hidden">
      <div className="absolute inset-0 bg-grid-light opacity-60 pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl xl:max-w-[1450px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-8 sm:mb-10">
          <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 font-semibold">
            Industries We Serve
          </span>
          <h2 className="mt-1 text-2xl sm:text-3xl lg:text-4xl font-black text-black tracking-tight leading-tight">
            Built for Businesses That Depend on Follow-Ups.
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-zinc-600 max-w-2xl">
            Configured AI voice workflows and instant WhatsApp automations tailored for high-conversion industry funnels.
          </p>
        </div>

        {/* 2-Column Grid: Industries on Left (7 cols), Form Card on Right (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: 6 Horizontal Industry Rows */}
          <div
            className="lg:col-span-7 xl:col-span-7 w-full border-t border-black border-b border-black divide-y divide-black"
            onMouseLeave={() => setHoveredId(null)}
          >
            {INDUSTRIES.map((ind, index) => {
              const Icon = industryIcons[ind.icon as keyof typeof industryIcons] || Sparkles;
              const style = industryStyles[ind.id] || {
                iconBg: 'bg-zinc-100 border border-zinc-200',
                iconText: 'text-black',
              };

              const isHovered = hoveredId === ind.id;
              const isAnyHovered = hoveredId !== null;

              return (
                <div
                  key={ind.id}
                  onMouseEnter={() => setHoveredId(ind.id)}
                  onClick={() => handleIndustrySelect(ind.title)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${ind.title} for setup demo`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleIndustrySelect(ind.title);
                    }
                  }}
                  className={`group relative w-full bg-white hover:bg-zinc-50/90 transition-colors duration-200 cursor-pointer overflow-hidden px-4 sm:px-6 py-4 ${
                    isHovered ? 'z-20' : isAnyHovered ? 'opacity-90 z-10' : 'z-10'
                  }`}
                >
                  <div className="flex flex-col gap-2 w-full">
                    {/* Top Row: Index + Icon + Heading + Tags (straight to heading) + Action Arrow */}
                    <div className="flex items-center justify-between gap-3 w-full">
                      {/* Left Block: Index Number + Icon + Heading + Tags */}
                      <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1 flex-wrap">
                        {/* Index Number */}
                        <span className="font-mono text-xs sm:text-sm font-bold text-zinc-400 group-hover:text-black transition-colors w-5 shrink-0">
                          {String(index + 1).padStart(2, '0')}
                        </span>

                        {/* Icon */}
                        <div
                          className={`w-7 h-7 rounded-lg ${style.iconBg} flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 shadow-xs`}
                        >
                          <Icon className={`w-3.5 h-3.5 ${style.iconText}`} />
                        </div>

                        {/* Heading */}
                        <h3 className="text-sm sm:text-base font-bold text-black tracking-tight whitespace-nowrap">
                          {ind.title}
                        </h3>

                        {/* Tags straight to the heading */}
                        <div className="hidden sm:flex items-center gap-1.5 flex-wrap ml-1">
                          {ind.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-700 border border-zinc-200 shadow-xs whitespace-nowrap group-hover:border-zinc-300 group-hover:text-black group-hover:bg-zinc-200/70 transition-all"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Far Right: Action Arrow */}
                      <div
                        aria-hidden="true"
                        className="w-7 h-7 rounded-full bg-zinc-100 border border-zinc-300/80 flex items-center justify-center text-zinc-700 group-hover:text-white group-hover:border-black group-hover:bg-black group-hover:translate-x-0.5 transition-all shrink-0 shadow-xs ml-1"
                      >
                        <ArrowRight className="w-3 h-3" />
                      </div>
                    </div>

                    {/* Mobile Tags (visible on small mobile screens below heading) */}
                    <div className="flex sm:hidden items-center gap-1.5 flex-wrap pl-7">
                      {ind.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[9.5px] font-mono font-medium px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-700 border border-zinc-200 shadow-xs whitespace-nowrap"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Bottom Row: Description spanning full width from left to right */}
                    <div className="pl-7 sm:pl-8 pr-1 sm:pr-2 w-full">
                      <p className="text-xs sm:text-[13px] text-zinc-600 group-hover:text-zinc-900 font-normal leading-relaxed transition-colors w-full">
                        {ind.workflowDescription}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: The Form Card (Sticky beside industries) */}
          <div id="demo-form" className="lg:col-span-5 xl:col-span-5 w-full lg:sticky lg:top-24 scroll-mt-24">
            <div className="relative rounded-3xl bg-zinc-950 border border-white/20 p-6 sm:p-7 shadow-2xl shadow-black/40 text-left text-white overflow-hidden">
              <div className="relative z-10 space-y-4">
                {/* Header: ₹4/min & Up to Full Setup at Once Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                      ₹4<span className="text-emerald-400 text-xl sm:text-2xl font-bold">/min</span>
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-950/70 border border-blue-500/40 text-blue-300 text-xs font-semibold shadow-xs">
                    <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                    <span>Up to Full Setup at Once</span>
                  </div>
                </div>

                {/* Feature Bullets Row: AI Voice Prompts | WhatsApp Sync | CRM Triage */}
                <div className="flex items-center justify-between text-xs font-medium text-white pt-1">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>AI Voice Prompts</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>WhatsApp Sync</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>CRM Triage</span>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-white/10" />

                {/* Submission Success State */}
                {submissionSuccess ? (
                  <div className="py-6 text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-sm">
                      <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                    </div>

                    <div className="space-y-1">
                      <span className="text-[11px] font-mono font-bold text-emerald-400 tracking-wider uppercase">
                        Demo Request Recorded
                      </span>
                      <h3 className="text-xl font-black text-white">
                        Thank You, {formData.fullName}!
                      </h3>
                      <p className="text-xs text-zinc-300 max-w-sm mx-auto font-medium">
                        Your request for <strong className="text-white">{formData.businessName}</strong> has been received. Our team will contact you shortly.
                      </p>
                    </div>

                    {/* Tracking Card */}
                    <div className="p-3.5 rounded-xl bg-zinc-900 border border-white/10 max-w-sm mx-auto text-left font-mono text-[11px] space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-zinc-400">Tracking ID:</span>
                        <span className="text-emerald-400 font-bold">{confirmedEnquiryId}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-zinc-400">Mobile:</span>
                        <span className="text-white">{formData.mobileNumber}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-zinc-400">Email:</span>
                        <span className="text-white">{formData.businessEmail}</span>
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="px-5 py-2.5 rounded-xl text-xs font-bold text-black bg-white hover:bg-zinc-200 transition-colors shadow-sm cursor-pointer"
                      >
                        Submit Another Request
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-3">
                    {/* Spam Honeypot */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="_hp_company">Do not fill this field</label>
                      <input
                        type="text"
                        id="_hp_company"
                        name="_hp_company"
                        value={formData._hp_company}
                        onChange={handleInputChange}
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </div>

                    {/* Error Banner */}
                    {apiErrorMessage && (
                      <div className="p-2.5 rounded-xl bg-rose-950/60 border border-rose-800 text-xs text-rose-300 flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        <div>
                          <p>{apiErrorMessage}</p>
                        </div>
                      </div>
                    )}

                    {/* Row 1: Full Name & Business Name */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="fullName" className="block text-xs font-medium text-zinc-200 mb-1">
                          Full Name <span className="text-emerald-400">*</span>
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleInputChange}
                            placeholder="e.g. Harsha Vardhan"
                            className={`w-full pl-9 pr-3 py-2.5 rounded-xl bg-white text-zinc-900 placeholder-zinc-400 text-xs sm:text-sm font-medium border transition-colors focus:outline-none focus:ring-2 focus:ring-black/20 ${
                              errors.fullName ? 'border-rose-500 bg-rose-50 text-rose-900' : 'border-zinc-200'
                            }`}
                            required
                          />
                        </div>
                        {errors.fullName && (
                          <p className="text-[10px] text-rose-400 font-medium mt-1">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="businessName" className="block text-xs font-medium text-zinc-200 mb-1">
                          Business Name <span className="text-emerald-400">*</span>
                        </label>
                        <div className="relative">
                          <Building className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="text"
                            id="businessName"
                            name="businessName"
                            value={formData.businessName}
                            onChange={handleInputChange}
                            placeholder="e.g. Apex Living"
                            className={`w-full pl-9 pr-3 py-2.5 rounded-xl bg-white text-zinc-900 placeholder-zinc-400 text-xs sm:text-sm font-medium border transition-colors focus:outline-none focus:ring-2 focus:ring-black/20 ${
                              errors.businessName ? 'border-rose-500 bg-rose-50 text-rose-900' : 'border-zinc-200'
                            }`}
                            required
                          />
                        </div>
                        {errors.businessName && (
                          <p className="text-[10px] text-rose-400 font-medium mt-1">{errors.businessName}</p>
                        )}
                      </div>
                    </div>

                    {/* Row 2: Mobile Number & Business Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="mobileNumber" className="block text-xs font-medium text-zinc-200 mb-1">
                          Mobile Number <span className="text-emerald-400">*</span>
                        </label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="tel"
                            id="mobileNumber"
                            name="mobileNumber"
                            value={formData.mobileNumber}
                            onChange={handleInputChange}
                            placeholder="+91 98450 12345"
                            className={`w-full pl-9 pr-3 py-2.5 rounded-xl bg-white text-zinc-900 placeholder-zinc-400 text-xs sm:text-sm font-medium border transition-colors focus:outline-none focus:ring-2 focus:ring-black/20 ${
                              errors.mobileNumber ? 'border-rose-500 bg-rose-50 text-rose-900' : 'border-zinc-200'
                            }`}
                            required
                          />
                        </div>
                        {errors.mobileNumber && (
                          <p className="text-[10px] text-rose-400 font-medium mt-1">{errors.mobileNumber}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="businessEmail" className="block text-xs font-medium text-zinc-200 mb-1">
                          Business Email <span className="text-emerald-400">*</span>
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="email"
                            id="businessEmail"
                            name="businessEmail"
                            value={formData.businessEmail}
                            onChange={handleInputChange}
                            placeholder="you@company.com"
                            className={`w-full pl-9 pr-3 py-2.5 rounded-xl bg-white text-zinc-900 placeholder-zinc-400 text-xs sm:text-sm font-medium border transition-colors focus:outline-none focus:ring-2 focus:ring-black/20 ${
                              errors.businessEmail ? 'border-rose-500 bg-rose-50 text-rose-900' : 'border-zinc-200'
                            }`}
                            required
                          />
                        </div>
                        {errors.businessEmail && (
                          <p className="text-[10px] text-rose-400 font-medium mt-1">{errors.businessEmail}</p>
                        )}
                      </div>
                    </div>

                    {/* Row 3: Calling Requirements Dropdown */}
                    <div>
                      <label htmlFor="callingRequirements" className="block text-xs font-medium text-zinc-200 mb-1">
                        Calling Requirements <span className="text-emerald-400">*</span>
                      </label>
                      <div className="relative">
                        <PhoneCall className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <select
                          id="callingRequirements"
                          name="callingRequirements"
                          value={formData.callingRequirements}
                          onChange={handleInputChange}
                          className="w-full pl-9 pr-9 py-2.5 rounded-xl bg-white text-zinc-900 border border-zinc-200 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-black/20 appearance-none cursor-pointer"
                        >
                          <option value="Inbound Calling">Inbound Calling</option>
                          <option value="Outbound Calling">Outbound Calling</option>
                          <option value="Inbound & Outbound Calling">Inbound &amp; Outbound Calling</option>
                          <option value="Complete AI Calling CRM">Complete AI Calling CRM</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-zinc-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                      {errors.callingRequirements && (
                        <p className="text-[10px] text-rose-400 font-medium mt-1">{errors.callingRequirements}</p>
                      )}
                    </div>

                    {/* Row 4: Interested In Description Box */}
                    <div>
                      <label htmlFor="interestedIn" className="block text-xs font-medium text-zinc-200 mb-1">
                        Interested In <span className="text-emerald-400">*</span>
                      </label>
                      <textarea
                        id="interestedIn"
                        name="interestedIn"
                        rows={3}
                        value={formData.interestedIn}
                        onChange={handleInputChange}
                        placeholder="Describe what you are interested in (e.g. monthly lead volume, telephony setup, custom AI prompts)..."
                        className={`w-full p-3 rounded-xl bg-white text-zinc-900 placeholder-zinc-400 text-xs sm:text-sm font-medium border transition-colors focus:outline-none focus:ring-2 focus:ring-black/20 resize-none leading-relaxed ${
                          errors.description ? 'border-rose-500 bg-rose-50 text-rose-900' : 'border-zinc-200'
                        }`}
                        required
                      />
                      {errors.description && (
                        <p className="text-[10px] text-rose-400 font-medium mt-1">{errors.description}</p>
                      )}
                    </div>

                    {/* Row 5: Agree Checkbox */}
                    <div className="pt-1">
                      <label className="flex items-start gap-2.5 cursor-pointer select-none group">
                        <input
                          type="checkbox"
                          id="consent"
                          name="consent"
                          checked={formData.consent}
                          onChange={handleInputChange}
                          className="mt-0.5 w-4 h-4 rounded border-zinc-600 bg-zinc-900 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-zinc-950 cursor-pointer"
                          required
                        />
                        <span className="text-xs font-normal text-zinc-300 leading-snug">
                          I agree to the{' '}
                          {onOpenPrivacy ? (
                            <button
                              type="button"
                              onClick={onOpenPrivacy}
                              className="text-white font-semibold underline hover:text-emerald-400 transition-colors cursor-pointer"
                            >
                              Privacy Policy
                            </button>
                          ) : (
                            <span className="text-white font-semibold underline">Privacy Policy</span>
                          )}{' '}
                          and authorize DevDoes to contact me for the setup demo. <span className="text-emerald-400">*</span>
                        </span>
                      </label>
                      {errors.consent && (
                        <p className="text-[10px] text-rose-400 font-medium mt-1">{errors.consent}</p>
                      )}
                    </div>

                    {/* Row 6: Submit Button */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl text-sm sm:text-base font-bold text-black bg-white hover:bg-zinc-200 shadow-xl transition-all duration-150 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin text-black" />
                            <span>Submitting Request...</span>
                          </>
                        ) : (
                          <>
                            <span>Book Free Setup Demo</span>
                            <ArrowRight className="w-4 h-4 text-black" />
                          </>
                        )}
                      </button>
                    </div>

                    {/* Footer Lock Notice */}
                    <div className="text-center pt-1">
                      <span className="text-[11px] text-zinc-400 font-normal">
                        🔒 All fields above are mandatory. Your details are strictly confidential.
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
