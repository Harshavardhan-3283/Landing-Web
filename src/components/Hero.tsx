import React, { useState } from 'react';
import {
  ArrowDown,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  User,
  Building,
  Phone,
  Mail,
  Loader2,
  AlertCircle,
  PhoneIncoming,
  PhoneOutgoing,
  Check,
} from 'lucide-react';
import type { FormErrors } from '../types';

interface HeroProps {
  onOpenPrivacy?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenPrivacy }) => {
  const [formData, setFormData] = useState<{
    fullName: string;
    businessName: string;
    mobileNumber: string;
    businessEmail: string;
    callingRequirements: string[];
    description: string;
    consent: boolean;
    _hp_company: string;
  }>({
    fullName: '',
    businessName: '',
    mobileNumber: '',
    businessEmail: '',
    callingRequirements: ['Inbound AI Calling'],
    description: '',
    consent: false,
    _hp_company: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<boolean>(false);
  const [confirmedEnquiryId, setConfirmedEnquiryId] = useState<string>('');
  const [apiErrorMessage, setApiErrorMessage] = useState<string | null>(null);

  const scrollToNext = () => {
    const nextSection = document.querySelector('#problem-solution');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleCallingOption = (option: string) => {
    setFormData((prev) => {
      const exists = prev.callingRequirements.includes(option);
      const updated = exists
        ? prev.callingRequirements.filter((item) => item !== option)
        : [...prev.callingRequirements, option];
      return { ...prev, callingRequirements: updated };
    });

    if (errors.callingRequirements) {
      setErrors((prev) => ({ ...prev, callingRequirements: undefined }));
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

    if (formData.callingRequirements.length === 0) {
      errs.callingRequirements = 'Please select at least one calling requirement.';
    }

    if (!formData.description || formData.description.trim().length < 2) {
      errs.description = 'Please describe what you are interested in.';
    }

    if (!formData.consent) {
      errs.consent = 'You must agree before submitting.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiErrorMessage(null);

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const callingText = formData.callingRequirements.join(', ');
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
          callingRequirements: callingText,
          description: formData.description,
          additionalRequirements: formData.description,
          interestedServices: formData.callingRequirements.length > 0 ? formData.callingRequirements : ['AI Calling Automation'],
          industry: 'Lead-Driven Business',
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
    } catch (err: any) {
      console.error('Enquiry submission error:', err);
      setApiErrorMessage(err.message || 'Unable to connect to service. Please try again.');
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
      callingRequirements: ['Inbound AI Calling'],
      description: '',
      consent: false,
      _hp_company: '',
    });
    setErrors({});
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full bg-white text-black flex flex-col items-center justify-center px-4 sm:px-8 lg:px-12 text-center overflow-hidden"
    >
      {/* Main 2-Column Container */}
      <div className="relative z-10 w-full max-w-7xl xl:max-w-[1450px] mx-auto my-auto py-12 sm:py-16 lg:py-20 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-14">
        {/* Left Column: Headline on crisp white */}
        <div className="flex-1 text-left w-full max-w-2xl lg:max-w-3xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] xl:text-[4.75rem] font-black text-black tracking-tight flex flex-col space-y-3 sm:space-y-4 leading-none">
            <div className="whitespace-nowrap">Never Miss a</div>
            <div className="whitespace-nowrap">
              <span className="inline-block bg-[#86efac] text-black px-3 sm:px-5 py-0.5 sm:py-1 rounded-xl sm:rounded-2xl shadow-sm">
                Lead
              </span>{' '}
              .
            </div>
            <div className="whitespace-nowrap">
              Let{' '}
              <span className="inline-block bg-[#9c9dd9] text-black px-3 sm:px-5 py-0.5 sm:py-1 rounded-xl sm:rounded-2xl shadow-sm">
                AI Handle
              </span>{' '}
              The
            </div>
            <div className="whitespace-nowrap">
              <span className="inline-block bg-[#f6ad55] text-black px-3 sm:px-5 py-0.5 sm:py-1 rounded-xl sm:rounded-2xl shadow-sm">
                Follow-Up
              </span>{' '}
              .
            </div>
          </h1>
        </div>

        {/* Right Column: Pricing & Turn-Key Setup Highlight Card with Integrated Form */}
        <div id="hero-card" className="w-full max-w-lg lg:max-w-[500px] xl:max-w-[540px] shrink-0">
          <div className="relative rounded-2xl bg-zinc-950 border border-white/20 p-5 sm:p-7 shadow-2xl shadow-black/40 overflow-hidden text-left text-white">
            <div className="relative z-10 space-y-4">
              {/* Rate Highlight: ₹4/min */}
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                    ₹4<span className="text-emerald-400 text-xl sm:text-2xl font-bold">/min</span>
                  </span>
                </div>
              </div>

              {/* Turn-key Setup Highlight: Up to Full Setup at Once */}
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 text-blue-400" />
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-white leading-tight">
                    Up to Full Setup at Once
                  </h4>
                </div>

                <ul className="text-xs sm:text-sm text-zinc-200 space-y-1.5 font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Custom AI voice prompts &amp; dialogues</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>WhatsApp business &amp; calendar sync</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>End-to-end CRM lead triage configured</span>
                  </li>
                </ul>
              </div>

              {/* Subtle Divider */}
              <div className="border-t border-white/10 pt-3" />

              {/* Integrated Form Section */}
              {submissionSuccess ? (
                <div className="py-4 text-center space-y-4">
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
                      Your demo request for <strong className="text-white">{formData.businessName}</strong> has been received. Our team will contact you shortly.
                    </p>
                  </div>

                  {/* Reference ID Card */}
                  <div className="p-3 rounded-xl bg-zinc-900 border border-white/10 max-w-sm mx-auto text-left font-mono text-[11px] space-y-1.5">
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
                      className="px-5 py-2 rounded-xl text-xs font-bold text-black bg-white hover:bg-zinc-200 transition-colors shadow-sm cursor-pointer"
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label htmlFor="heroFullName" className="block text-[13px] font-medium text-zinc-200 mb-1">
                        Full Name <span className="text-emerald-400">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          id="heroFullName"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="e.g. Harsha Vardhan"
                          className={`w-full pl-9 pr-3 py-2 rounded-xl bg-zinc-900 border text-xs text-white placeholder-zinc-500 focus:outline-none transition-colors ${
                            errors.fullName
                              ? 'border-rose-500 bg-rose-950/20 text-rose-200'
                              : 'border-white/15 focus:border-white focus:ring-1 focus:ring-white/30'
                          }`}
                          required
                        />
                      </div>
                      {errors.fullName && (
                        <p className="text-[10px] text-rose-400 font-medium mt-0.5">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="heroBusinessName" className="block text-[13px] font-medium text-zinc-200 mb-1">
                        Business Name <span className="text-emerald-400">*</span>
                      </label>
                      <div className="relative">
                        <Building className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          id="heroBusinessName"
                          name="businessName"
                          value={formData.businessName}
                          onChange={handleInputChange}
                          placeholder="e.g. Apex Living"
                          className={`w-full pl-9 pr-3 py-2 rounded-xl bg-zinc-900 border text-xs text-white placeholder-zinc-500 focus:outline-none transition-colors ${
                            errors.businessName
                              ? 'border-rose-500 bg-rose-950/20 text-rose-200'
                              : 'border-white/15 focus:border-white focus:ring-1 focus:ring-white/30'
                          }`}
                          required
                        />
                      </div>
                      {errors.businessName && (
                        <p className="text-[10px] text-rose-400 font-medium mt-0.5">{errors.businessName}</p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Mobile Number & Business Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label htmlFor="heroMobileNumber" className="block text-[13px] font-medium text-zinc-200 mb-1">
                        Mobile Number <span className="text-emerald-400">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          id="heroMobileNumber"
                          name="mobileNumber"
                          value={formData.mobileNumber}
                          onChange={handleInputChange}
                          placeholder="+91 98450 12345"
                          className={`w-full pl-9 pr-3 py-2 rounded-xl bg-zinc-900 border text-xs text-white placeholder-zinc-500 focus:outline-none transition-colors ${
                            errors.mobileNumber
                              ? 'border-rose-500 bg-rose-950/20 text-rose-200'
                              : 'border-white/15 focus:border-white focus:ring-1 focus:ring-white/30'
                          }`}
                          required
                        />
                      </div>
                      {errors.mobileNumber && (
                        <p className="text-[10px] text-rose-400 font-medium mt-0.5">{errors.mobileNumber}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="heroBusinessEmail" className="block text-[13px] font-medium text-zinc-200 mb-1">
                        Business Email <span className="text-emerald-400">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          id="heroBusinessEmail"
                          name="businessEmail"
                          value={formData.businessEmail}
                          onChange={handleInputChange}
                          placeholder="you@company.com"
                          className={`w-full pl-9 pr-3 py-2 rounded-xl bg-zinc-900 border text-xs text-white placeholder-zinc-500 focus:outline-none transition-colors ${
                            errors.businessEmail
                              ? 'border-rose-500 bg-rose-950/20 text-rose-200'
                              : 'border-white/15 focus:border-white focus:ring-1 focus:ring-white/30'
                          }`}
                          required
                        />
                      </div>
                      {errors.businessEmail && (
                        <p className="text-[10px] text-rose-400 font-medium mt-0.5">{errors.businessEmail}</p>
                      )}
                    </div>
                  </div>

                  {/* Row 3: Calling Requirements (Previous Options) */}
                  <div>
                    <label className="block text-[13px] font-medium text-zinc-200 mb-1.5">
                      Calling Requirements <span className="text-emerald-400">*</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {/* Option 1: Inbound AI Calling */}
                      <button
                        type="button"
                        onClick={() => toggleCallingOption('Inbound AI Calling')}
                        className={`py-2 px-3 rounded-xl border text-left text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                          formData.callingRequirements.includes('Inbound AI Calling')
                            ? 'bg-emerald-500/15 text-white border-emerald-400 shadow-sm'
                            : 'bg-zinc-900/90 text-zinc-300 border-white/15 hover:border-white/30 hover:bg-zinc-800'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <PhoneIncoming className={`w-3.5 h-3.5 shrink-0 ${formData.callingRequirements.includes('Inbound AI Calling') ? 'text-emerald-400' : 'text-zinc-400'}`} />
                          <span className="truncate">Inbound Calling</span>
                        </div>
                        <div
                          className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ml-1.5 ${
                            formData.callingRequirements.includes('Inbound AI Calling')
                              ? 'bg-emerald-500 text-black border-emerald-400'
                              : 'border-zinc-600 bg-zinc-800'
                          }`}
                        >
                          {formData.callingRequirements.includes('Inbound AI Calling') && (
                            <Check className="w-2.5 h-2.5 text-black stroke-[3]" />
                          )}
                        </div>
                      </button>

                      {/* Option 2: Outbound AI Calling */}
                      <button
                        type="button"
                        onClick={() => toggleCallingOption('Outbound AI Calling')}
                        className={`py-2 px-3 rounded-xl border text-left text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                          formData.callingRequirements.includes('Outbound AI Calling')
                            ? 'bg-emerald-500/15 text-white border-emerald-400 shadow-sm'
                            : 'bg-zinc-900/90 text-zinc-300 border-white/15 hover:border-white/30 hover:bg-zinc-800'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <PhoneOutgoing className={`w-3.5 h-3.5 shrink-0 ${formData.callingRequirements.includes('Outbound AI Calling') ? 'text-emerald-400' : 'text-zinc-400'}`} />
                          <span className="truncate">Outbound Calling</span>
                        </div>
                        <div
                          className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ml-1.5 ${
                            formData.callingRequirements.includes('Outbound AI Calling')
                              ? 'bg-emerald-500 text-black border-emerald-400'
                              : 'border-zinc-600 bg-zinc-800'
                          }`}
                        >
                          {formData.callingRequirements.includes('Outbound AI Calling') && (
                            <Check className="w-2.5 h-2.5 text-black stroke-[3]" />
                          )}
                        </div>
                      </button>

                      {/* Option 3: Complete AI Calling CRM (Full Width) */}
                      <button
                        type="button"
                        onClick={() => toggleCallingOption('Complete AI Calling CRM')}
                        className={`col-span-2 py-2 px-3 rounded-xl border text-left text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                          formData.callingRequirements.includes('Complete AI Calling CRM')
                            ? 'bg-emerald-500/15 text-white border-emerald-400 shadow-sm'
                            : 'bg-zinc-900/90 text-zinc-300 border-white/15 hover:border-white/30 hover:bg-zinc-800'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Sparkles className={`w-3.5 h-3.5 shrink-0 ${formData.callingRequirements.includes('Complete AI Calling CRM') ? 'text-emerald-400' : 'text-blue-400'}`} />
                          <span className="font-bold">Complete AI Calling CRM</span>
                          <span className="text-[9px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-white/10 text-zinc-300 border border-white/10">
                            Full Suite
                          </span>
                        </div>
                        <div
                          className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ml-1.5 ${
                            formData.callingRequirements.includes('Complete AI Calling CRM')
                              ? 'bg-emerald-500 text-black border-emerald-400'
                              : 'border-zinc-600 bg-zinc-800'
                          }`}
                        >
                          {formData.callingRequirements.includes('Complete AI Calling CRM') && (
                            <Check className="w-2.5 h-2.5 text-black stroke-[3]" />
                          )}
                        </div>
                      </button>
                    </div>
                    {errors.callingRequirements && (
                      <p className="text-[10px] text-rose-400 font-medium mt-1">{errors.callingRequirements}</p>
                    )}
                  </div>

                  {/* Row 4: Interested In Description Box */}
                  <div>
                    <label htmlFor="heroDescription" className="block text-[13px] font-medium text-zinc-200 mb-1">
                      Interested In <span className="text-emerald-400">*</span>
                    </label>
                    <textarea
                      id="heroDescription"
                      name="description"
                      rows={2}
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="Describe what you are interested in (e.g. monthly lead volume, telephony setup, custom AI prompts)..."
                      className={`w-full px-3 py-2 rounded-xl bg-zinc-900 border text-xs text-white placeholder-zinc-500 focus:outline-none transition-colors resize-none leading-relaxed ${
                        errors.description
                          ? 'border-rose-500 bg-rose-950/20 text-rose-200'
                          : 'border-white/15 focus:border-white focus:ring-1 focus:ring-white/30'
                      }`}
                      required
                    />
                    {errors.description && (
                      <p className="text-[10px] text-rose-400 font-medium mt-0.5">{errors.description}</p>
                    )}
                  </div>

                  {/* Row 4: Agree Checkbox */}
                  <div className="pt-0.5">
                    <label className="flex items-start gap-2.5 cursor-pointer select-none group">
                      <input
                        type="checkbox"
                        id="heroConsent"
                        name="consent"
                        checked={formData.consent}
                        onChange={handleInputChange}
                        className="mt-0.5 w-4 h-4 rounded border-white/20 bg-zinc-900 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-zinc-950 cursor-pointer"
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

                  {/* Submit Button */}
                  <div className="pt-1.5">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold text-black bg-white hover:bg-zinc-200 shadow-lg transition-all duration-150 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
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

                  {/* Footer mandatory note */}
                  <div className="text-center pt-0.5">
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

      {/* Subtle bottom scroll prompt */}
      <button
        type="button"
        onClick={scrollToNext}
        className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-black transition-colors cursor-pointer group z-10"
        aria-label="Scroll to next section"
      >
        <span className="text-[10px] font-mono uppercase tracking-widest text-black">
          Scroll
        </span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce text-black" />
      </button>
    </section>
  );
};
