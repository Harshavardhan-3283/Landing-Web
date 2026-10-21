import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  User,
  Building,
  Phone,
  Mail,
  Loader2,
  AlertCircle,
  ShieldCheck,
  PhoneCall,
  Check,
} from 'lucide-react';
import type { EnquiryFormData, FormErrors } from '../types';

interface DemoFormProps {
  onOpenPrivacy?: () => void;
}

const MONTHLY_LEAD_VOLUME_OPTIONS = [
  'Below 100 leads',
  '100–500 leads',
  '500–1,000 leads',
  '1,000+ leads',
];

const INTERESTED_IN_OPTIONS = [
  'Inbound AI Calling',
  'Outbound AI Calling',
  'Complete AI Calling CRM',
];

export const DemoForm: React.FC<DemoFormProps> = ({ onOpenPrivacy }) => {
  const [formData, setFormData] = useState<EnquiryFormData>({
    fullName: '',
    businessName: '',
    mobileNumber: '',
    businessEmail: '',
    monthlyLeadVolume: '',
    interestedIn: ['Inbound AI Calling'],
    _hp_company: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<boolean>(false);
  const [confirmedEnquiryId, setConfirmedEnquiryId] = useState<string>('');
  const [apiErrorMessage, setApiErrorMessage] = useState<string | null>(null);

  const validateForm = (): boolean => {
    const errs: FormErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      errs.fullName = 'Full Name is required (minimum 2 characters).';
    }

    if (!formData.businessName.trim() || formData.businessName.trim().length < 2) {
      errs.businessName = 'Business Name is required.';
    }

    const digitsOnly = formData.mobileNumber.replace(/\D/g, '');
    if (!formData.mobileNumber.trim() || digitsOnly.length < 7 || digitsOnly.length > 16) {
      errs.mobileNumber = 'Please enter a valid mobile number (7 to 15 digits).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!formData.businessEmail.trim() || !emailRegex.test(formData.businessEmail.trim())) {
      errs.businessEmail = 'Please provide a valid business email address.';
    }

    if (!formData.monthlyLeadVolume) {
      errs.monthlyLeadVolume = 'Please select your approximate monthly lead volume.';
    }

    if (!formData.interestedIn || formData.interestedIn.length === 0) {
      errs.interestedIn = 'Please select at least one area of interest.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    setApiErrorMessage(null);
  };

  const toggleInterestedIn = (option: string) => {
    setFormData((prev) => {
      const list = prev.interestedIn || [];
      const exists = list.includes(option);
      const updated = exists
        ? list.filter((item) => item !== option)
        : [...list, option];
      return { ...prev, interestedIn: updated };
    });

    if (errors.interestedIn) {
      setErrors((prev) => ({ ...prev, interestedIn: undefined }));
    }
  };

  const selectLeadVolume = (volume: string) => {
    setFormData((prev) => ({ ...prev, monthlyLeadVolume: volume }));
    if (errors.monthlyLeadVolume) {
      setErrors((prev) => ({ ...prev, monthlyLeadVolume: undefined }));
    }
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
          monthlyLeadVolume: formData.monthlyLeadVolume,
          interestedServices: formData.interestedIn,
          industry: 'Lead-Driven Business',
          preferredContact: 'WhatsApp',
          consent: true,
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
      setApiErrorMessage(err.message || 'Unable to connect to the enquiry service. Please try again.');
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
      monthlyLeadVolume: '',
      interestedIn: ['Inbound AI Calling'],
      _hp_company: '',
    });
    setErrors({});
  };

  const focusForm = () => {
    const input = document.getElementById('fullName');
    if (input) {
      input.focus();
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="demo-form" className="py-20 sm:py-24 bg-white text-black relative border-t border-black/10 scroll-mt-20">
      <div className="absolute inset-0 bg-grid-light opacity-60 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-3 mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black tracking-tight leading-tight">
            Book Your Free Setup Demo.
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 max-w-2xl mx-auto font-medium">
            Lock in your turn-key AI voice calling setup. Fill in your details below and our team will configure a live simulation for your workflow.
          </p>
        </div>

        {/* Two-Column Layout: Left = Turn-Key Setup Highlight Card, Right = Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: ₹3/min Setup Card */}
          <div className="lg:col-span-5 w-full">
            <div className="rounded-2xl bg-zinc-950 border border-white/20 p-7 sm:p-8 xl:p-9 shadow-2xl shadow-black/40 text-left relative overflow-hidden">
              <div className="space-y-6">
                {/* Rate Highlight: ₹3/min */}
                <div className="pb-1">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl sm:text-6xl font-black text-white tracking-tight">
                      ₹3<span className="text-emerald-400 text-2xl sm:text-3xl font-bold">/min</span>
                    </span>
                    <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 rounded-md">
                      Starting at ₹3/min
                    </span>
                  </div>
                </div>

                {/* Turn-key Setup Highlight: Up to Full Setup at Once */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center shrink-0">
                      <Sparkles className="w-4.5 h-4.5 text-blue-400" />
                    </div>
                    <h4 className="text-lg sm:text-xl font-bold text-white leading-tight">
                      Up to Full Setup at Once
                    </h4>
                  </div>

                  <ul className="text-sm sm:text-base text-zinc-200 space-y-3 pt-1 font-medium">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Custom AI voice prompts &amp; dialogues</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>WhatsApp business &amp; calendar sync</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>End-to-end CRM lead triage configured</span>
                    </li>
                  </ul>
                </div>

                {/* Action Button: Book Free Setup Demo */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={focusForm}
                    className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-xl text-sm sm:text-base font-bold text-black bg-white hover:bg-zinc-200 transition-colors shadow-lg cursor-pointer"
                  >
                    <span>Book Free Setup Demo</span>
                    <ArrowRight className="w-4 h-4 text-black" />
                  </button>
                </div>

                {/* Trust Highlights */}
                <div className="pt-3 border-t border-white/10 text-xs text-zinc-400 space-y-2">
                  <div className="flex items-center gap-2 text-zinc-300">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>No locked contracts • Pay only for spoken minutes</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 pl-6">
                    Our team configures and tests the complete voice engine before you go live.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: The Enquiry Form */}
          <div className="lg:col-span-7 w-full">
            <div className="rounded-2xl bg-zinc-950 border border-white/20 p-6 sm:p-8 shadow-2xl text-left text-white relative">
              {submissionSuccess ? (
                <div className="py-8 text-center space-y-6">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-mono font-bold text-emerald-400 tracking-wider uppercase">
                      Demo Request Recorded
                    </span>
                    <h3 className="text-2xl font-black text-white">
                      Thank You, {formData.fullName}!
                    </h3>
                    <p className="text-sm text-zinc-300 max-w-lg mx-auto font-medium">
                      Your demo request for <strong className="text-white">{formData.businessName}</strong> has been received. Our team will contact you shortly.
                    </p>
                  </div>

                  {/* Reference ID Card */}
                  <div className="p-4 rounded-xl bg-zinc-900 border border-white/10 max-w-md mx-auto text-left font-mono text-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Reference Tracking ID:</span>
                      <span className="text-emerald-400 font-bold">{confirmedEnquiryId}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Mobile Number:</span>
                      <span className="text-white">{formData.mobileNumber}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Business Email:</span>
                      <span className="text-white">{formData.businessEmail}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Lead Volume:</span>
                      <span className="text-white">{formData.monthlyLeadVolume}</span>
                    </div>
                  </div>

                  {/* Next Steps */}
                  <div className="max-w-md mx-auto text-left p-4 rounded-xl bg-blue-500/10 border border-blue-500/25 text-xs text-zinc-200 space-y-1.5 font-sans font-medium">
                    <h4 className="font-bold text-blue-300 text-sm flex items-center gap-1.5">
                      <PhoneCall className="w-4 h-4 text-blue-400" />
                      What Happens Next:
                    </h4>
                    <p>1. Our voice architect reviews your setup requirements.</p>
                    <p>2. We build a live call simulation tailored to {formData.interestedIn?.join(', ') || 'your workflow'}.</p>
                    <p>3. We reach out via WhatsApp/Phone to schedule your walkthrough.</p>
                  </div>

                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-6 py-2.5 rounded-xl text-xs font-bold text-black bg-white hover:bg-zinc-200 transition-colors shadow-sm cursor-pointer"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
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
                    <div className="p-3.5 rounded-xl bg-rose-950/60 border border-rose-800 text-sm text-rose-300 flex items-start gap-2.5">
                      <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                      <div>
                        <h5 className="font-bold text-rose-200">Submission Alert</h5>
                        <p className="mt-0.5 text-xs text-rose-300">{apiErrorMessage}</p>
                      </div>
                    </div>
                  )}

                  {/* Row 1: Full Name & Business Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-bold text-zinc-300 mb-1.5">
                        Full Name <span className="text-emerald-400">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          id="fullName"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="e.g. Harsha Vardhan"
                          className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-zinc-900 border text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors ${
                            errors.fullName
                              ? 'border-rose-500 bg-rose-950/20 text-rose-200'
                              : 'border-white/15 focus:border-white focus:ring-1 focus:ring-white/30'
                          }`}
                          required
                        />
                      </div>
                      {errors.fullName && (
                        <p className="text-xs text-rose-400 font-medium mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="businessName" className="block text-xs font-bold text-zinc-300 mb-1.5">
                        Business Name <span className="text-emerald-400">*</span>
                      </label>
                      <div className="relative">
                        <Building className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          id="businessName"
                          name="businessName"
                          value={formData.businessName}
                          onChange={handleInputChange}
                          placeholder="e.g. Apex Living Real Estate"
                          className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-zinc-900 border text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors ${
                            errors.businessName
                              ? 'border-rose-500 bg-rose-950/20 text-rose-200'
                              : 'border-white/15 focus:border-white focus:ring-1 focus:ring-white/30'
                          }`}
                          required
                        />
                      </div>
                      {errors.businessName && (
                        <p className="text-xs text-rose-400 font-medium mt-1">{errors.businessName}</p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Mobile Number & Business Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="mobileNumber" className="block text-xs font-bold text-zinc-300 mb-1.5">
                        Mobile Number <span className="text-emerald-400">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          id="mobileNumber"
                          name="mobileNumber"
                          value={formData.mobileNumber}
                          onChange={handleInputChange}
                          placeholder="+91 98450 12345"
                          className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-zinc-900 border text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors ${
                            errors.mobileNumber
                              ? 'border-rose-500 bg-rose-950/20 text-rose-200'
                              : 'border-white/15 focus:border-white focus:ring-1 focus:ring-white/30'
                          }`}
                          required
                        />
                      </div>
                      {errors.mobileNumber && (
                        <p className="text-xs text-rose-400 font-medium mt-1">{errors.mobileNumber}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="businessEmail" className="block text-xs font-bold text-zinc-300 mb-1.5">
                        Business Email <span className="text-emerald-400">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          id="businessEmail"
                          name="businessEmail"
                          value={formData.businessEmail}
                          onChange={handleInputChange}
                          placeholder="you@company.com"
                          className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-zinc-900 border text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors ${
                            errors.businessEmail
                              ? 'border-rose-500 bg-rose-950/20 text-rose-200'
                              : 'border-white/15 focus:border-white focus:ring-1 focus:ring-white/30'
                          }`}
                          required
                        />
                      </div>
                      {errors.businessEmail && (
                        <p className="text-xs text-rose-400 font-medium mt-1">{errors.businessEmail}</p>
                      )}
                    </div>
                  </div>

                  {/* Row 3: Monthly Lead Volume */}
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1.5">
                      Monthly Lead Volume <span className="text-emerald-400">*</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {MONTHLY_LEAD_VOLUME_OPTIONS.map((vol) => {
                        const isSelected = formData.monthlyLeadVolume === vol;
                        return (
                          <button
                            type="button"
                            key={vol}
                            onClick={() => selectLeadVolume(vol)}
                            className={`py-2.5 px-3 rounded-xl border text-xs font-bold text-center transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-white text-black border-white shadow-md'
                                : 'bg-zinc-900 text-zinc-300 border-white/15 hover:border-white/35 hover:bg-zinc-800'
                            }`}
                          >
                            <span>{vol}</span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.monthlyLeadVolume && (
                      <p className="text-xs text-rose-400 font-medium mt-1">{errors.monthlyLeadVolume}</p>
                    )}
                  </div>

                  {/* Row 4: Interested In */}
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1.5">
                      Interested In <span className="text-emerald-400">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {INTERESTED_IN_OPTIONS.map((option) => {
                        const isChecked = Boolean(formData.interestedIn?.includes(option));
                        return (
                          <button
                            type="button"
                            key={option}
                            onClick={() => toggleInterestedIn(option)}
                            className={`p-3 rounded-xl border text-left text-xs font-bold flex items-center justify-between transition-all cursor-pointer ${
                              isChecked
                                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/50 shadow-sm'
                                : 'bg-zinc-900 text-zinc-300 border-white/15 hover:border-white/35 hover:bg-zinc-800'
                            }`}
                          >
                            <span>{option}</span>
                            <div
                              className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ml-1.5 ${
                                isChecked
                                  ? 'bg-emerald-500 text-black border-emerald-500'
                                  : 'border-zinc-600 bg-zinc-800'
                              }`}
                            >
                              {isChecked && <Check className="w-3 h-3 text-black stroke-[3]" />}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    {errors.interestedIn && (
                      <p className="text-xs text-rose-400 font-medium mt-1">{errors.interestedIn}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl text-base font-bold text-black bg-white hover:bg-zinc-200 shadow-xl transition-all duration-150 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin text-black" />
                          <span>Submitting Demo Request...</span>
                        </>
                      ) : (
                        <>
                          <span>Book Free Setup Demo</span>
                          <ArrowRight className="w-4 h-4 text-black" />
                        </>
                      )}
                    </button>
                  </div>

                  {/* Privacy / Confidentiality notice */}
                  <div className="flex items-center justify-center gap-2 text-[11px] text-zinc-400 text-center pt-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-zinc-500" />
                    <span>
                      Your details are strictly confidential.{' '}
                      {onOpenPrivacy && (
                        <button
                          type="button"
                          onClick={onOpenPrivacy}
                          className="underline hover:text-white transition-colors cursor-pointer"
                        >
                          Privacy Policy
                        </button>
                      )}
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
