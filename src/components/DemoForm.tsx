import React, { useState } from 'react';
import {
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  PhoneCall,
  ShieldCheck,
  Building,
  Mail,
  User,
  Phone,
  Globe,
  MessageSquare,
} from 'lucide-react';
import type { EnquiryFormData, FormErrors } from '../types';

interface DemoFormProps {
  onOpenPrivacy?: () => void;
}

const SERVICE_OPTIONS = [
  'AI Voice Calling',
  'WhatsApp Automation',
  'Appointment Scheduling',
  'Lead Management CRM',
  'Custom AI Automation',
];

const INDUSTRY_OPTIONS = [
  'Hospitals and Clinics',
  'Real Estate Agencies',
  'Education & Training Institutes',
  'Sales & Customer Support Teams',
  'Home Services & Contractors',
  'Legal & Financial Services',
  'Automotive & Dealerships',
  'B2B SaaS & Tech',
  'Other Lead-Driven Business',
];

const LEAD_VOLUME_OPTIONS = [
  'Less than 100 leads / month',
  '100 – 500 leads / month',
  '500 – 2,000 leads / month',
  '2,000 – 10,000 leads / month',
  '10,000+ leads / month',
];

export const DemoForm: React.FC<DemoFormProps> = ({ onOpenPrivacy }) => {
  const [formData, setFormData] = useState<EnquiryFormData>({
    fullName: '',
    businessName: '',
    workEmail: '',
    mobileNumber: '',
    industry: '',
    websiteUrl: '',
    monthlyLeadVolume: '',
    interestedServices: ['AI Voice Calling', 'WhatsApp Automation'],
    additionalRequirements: '',
    preferredContact: 'WhatsApp',
    consent: false,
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
      errs.businessName = 'Business or Company Name is required.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!formData.workEmail.trim() || !emailRegex.test(formData.workEmail.trim())) {
      errs.workEmail = 'Please provide a valid work email address.';
    }

    const digitsOnly = formData.mobileNumber.replace(/\D/g, '');
    if (!formData.mobileNumber.trim() || digitsOnly.length < 7 || digitsOnly.length > 16) {
      errs.mobileNumber = 'Please provide a valid contact number (7 to 15 digits).';
    }

    if (!formData.industry) {
      errs.industry = 'Please select your industry.';
    }

    if (!formData.monthlyLeadVolume) {
      errs.monthlyLeadVolume = 'Please select your monthly lead volume.';
    }

    if (formData.interestedServices.length === 0) {
      errs.interestedServices = 'Please select at least one interested service.';
    }

    if (!formData.consent) {
      errs.consent = 'You must agree to the privacy policy and permit contact regarding your demo.';
    }

    if (formData.websiteUrl.trim()) {
      const urlPattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/i;
      if (!urlPattern.test(formData.websiteUrl.trim())) {
        errs.websiteUrl = 'Please enter a valid website URL or leave blank.';
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    setApiErrorMessage(null);
  };

  const toggleService = (service: string) => {
    setFormData((prev) => {
      const exists = prev.interestedServices.includes(service);
      const updated = exists
        ? prev.interestedServices.filter((s) => s !== service)
        : [...prev.interestedServices, service];
      return { ...prev, interestedServices: updated };
    });
    if (errors.interestedServices) {
      setErrors((prev) => ({ ...prev, interestedServices: undefined }));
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
          workEmail: formData.workEmail,
          mobileNumber: formData.mobileNumber,
          industry: formData.industry,
          websiteUrl: formData.websiteUrl,
          monthlyLeadVolume: formData.monthlyLeadVolume,
          interestedServices: formData.interestedServices,
          additionalRequirements: formData.additionalRequirements,
          preferredContact: formData.preferredContact,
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
        throw new Error(data.error || 'Failed to record demo request. Please try again.');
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
      workEmail: '',
      mobileNumber: '',
      industry: '',
      websiteUrl: '',
      monthlyLeadVolume: '',
      interestedServices: ['AI Voice Calling', 'WhatsApp Automation'],
      additionalRequirements: '',
      preferredContact: 'WhatsApp',
      consent: false,
      _hp_company: '',
    });
    setErrors({});
  };

  return (
    <section id="demo-form" className="py-28 bg-black text-white relative border-t border-white/10 scroll-mt-20">
      <div className="absolute inset-0 bg-grid-dark opacity-40 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-xs font-bold text-blue-400 uppercase tracking-wider">
            <PhoneCall className="w-3.5 h-3.5 text-blue-400" />
            <span>Consultation &amp; Architecture Walkthrough</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            See How AI Calling Can Work for Your Business.
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto font-medium">
            Tell us a little about your business. Our team will get in touch to understand your requirements and arrange a demo.
          </p>
        </div>

        {/* Form Container Card */}
        <div className="rounded-2xl bg-zinc-950 border border-white/20 p-6 sm:p-10 shadow-2xl relative text-left">
          {submissionSuccess ? (
            <div className="py-8 text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/10">
                <CheckCircle2 className="w-8 h-8 text-emerald-400" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-emerald-400 tracking-wider uppercase">
                  Enquiry Successfully Recorded
                </span>
                <h3 className="text-2xl font-black text-white">
                  Thank You, {formData.fullName}!
                </h3>
                <p className="text-sm text-zinc-300 max-w-lg mx-auto font-medium">
                  Your demo request for <strong className="text-white">{formData.businessName}</strong> has been securely registered in our system.
                </p>
              </div>

              {/* Reference ID Card */}
              <div className="p-4 rounded-xl bg-zinc-900 border border-emerald-500/30 max-w-md mx-auto text-left font-mono text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Reference Tracking ID:</span>
                  <span className="text-emerald-400 font-bold">{confirmedEnquiryId}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Preferred Channel:</span>
                  <span className="text-white font-bold capitalize">{formData.preferredContact}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Contact Target:</span>
                  <span className="text-white">{formData.workEmail}</span>
                </div>
              </div>

              {/* Next Steps */}
              <div className="max-w-md mx-auto text-left p-4 rounded-xl bg-zinc-900 border border-blue-500/30 text-xs text-zinc-300 space-y-1.5 font-sans font-medium">
                <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
                  <PhoneCall className="w-4 h-4 text-blue-400" />
                  What Happens Next:
                </h4>
                <p>1. Our solution architect reviews your industry ({formData.industry}) requirements.</p>
                <p>2. We prepare a live call simulation customized with sample dialogues for your services.</p>
                <p>3. We will connect with you via {formData.preferredContact} within 1 business day.</p>
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 border border-blue-500 transition-colors shadow-md shadow-blue-500/20"
                >
                  Submit Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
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
                <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-500/40 flex items-start gap-3 text-sm text-rose-200">
                  <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-rose-300">Submission Alert</h5>
                    <p className="mt-0.5 text-xs text-rose-200/90">{apiErrorMessage}</p>
                  </div>
                </div>
              )}

              {/* Row 1: Full Name & Business Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-bold text-white mb-1.5">
                    Full Name <span className="text-zinc-400">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="e.g. Harsha Vardhan"
                      className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-black border text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors ${
                        errors.fullName ? 'border-rose-500 bg-rose-950/20 font-semibold' : 'border-white/20 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50'
                      }`}
                      required
                    />
                  </div>
                  {errors.fullName && (
                    <p className="text-xs text-rose-400 font-semibold mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="businessName" className="block text-xs font-bold text-white mb-1.5">
                    Business / Organization Name <span className="text-zinc-400">*</span>
                  </label>
                  <div className="relative">
                    <Building className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      id="businessName"
                      name="businessName"
                      value={formData.businessName}
                      onChange={handleInputChange}
                      placeholder="e.g. Apex Living Real Estate"
                      className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-black border text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors ${
                        errors.businessName ? 'border-rose-500 bg-rose-950/20 font-semibold' : 'border-white/20 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50'
                      }`}
                      required
                    />
                  </div>
                  {errors.businessName && (
                    <p className="text-xs text-rose-400 font-semibold mt-1">{errors.businessName}</p>
                  )}
                </div>
              </div>

              {/* Row 2: Work Email & Mobile Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="workEmail" className="block text-xs font-bold text-white mb-1.5">
                    Work Email Address <span className="text-zinc-400">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      id="workEmail"
                      name="workEmail"
                      value={formData.workEmail}
                      onChange={handleInputChange}
                      placeholder="you@company.com"
                      className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-black border text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors ${
                        errors.workEmail ? 'border-rose-500 bg-rose-950/20 font-semibold' : 'border-white/20 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50'
                      }`}
                      required
                    />
                  </div>
                  {errors.workEmail && (
                    <p className="text-xs text-rose-400 font-semibold mt-1">{errors.workEmail}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="mobileNumber" className="block text-xs font-bold text-white mb-1.5">
                    Mobile / Contact Number <span className="text-zinc-400">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      id="mobileNumber"
                      name="mobileNumber"
                      value={formData.mobileNumber}
                      onChange={handleInputChange}
                      placeholder="+91 98450 12345"
                      className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-black border text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors ${
                        errors.mobileNumber ? 'border-rose-500 bg-rose-950/20 font-semibold' : 'border-white/20 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50'
                      }`}
                      required
                    />
                  </div>
                  {errors.mobileNumber && (
                    <p className="text-xs text-rose-400 font-semibold mt-1">{errors.mobileNumber}</p>
                  )}
                </div>
              </div>

              {/* Row 3: Industry & Monthly Lead Volume */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="industry" className="block text-xs font-bold text-white mb-1.5">
                    Industry <span className="text-zinc-400">*</span>
                  </label>
                  <select
                    id="industry"
                    name="industry"
                    value={formData.industry}
                    onChange={handleInputChange}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-black border text-sm text-white focus:outline-none transition-colors ${
                      errors.industry ? 'border-rose-500 font-semibold' : 'border-white/20 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50'
                    }`}
                    required
                  >
                    <option value="" disabled className="text-zinc-500">
                      Select your industry...
                    </option>
                    {INDUSTRY_OPTIONS.map((ind) => (
                      <option key={ind} value={ind} className="bg-black text-white">
                        {ind}
                      </option>
                    ))}
                  </select>
                  {errors.industry && (
                    <p className="text-xs text-rose-400 font-semibold mt-1">{errors.industry}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="monthlyLeadVolume" className="block text-xs font-bold text-white mb-1.5">
                    Approximate Monthly Lead Volume <span className="text-zinc-400">*</span>
                  </label>
                  <select
                    id="monthlyLeadVolume"
                    name="monthlyLeadVolume"
                    value={formData.monthlyLeadVolume}
                    onChange={handleInputChange}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-black border text-sm text-white focus:outline-none transition-colors ${
                      errors.monthlyLeadVolume ? 'border-rose-500 font-semibold' : 'border-white/20 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50'
                    }`}
                    required
                  >
                    <option value="" disabled className="text-zinc-500">
                      Select lead volume range...
                    </option>
                    {LEAD_VOLUME_OPTIONS.map((vol) => (
                      <option key={vol} value={vol} className="bg-black text-white">
                        {vol}
                      </option>
                    ))}
                  </select>
                  {errors.monthlyLeadVolume && (
                    <p className="text-xs text-rose-400 font-semibold mt-1">{errors.monthlyLeadVolume}</p>
                  )}
                </div>
              </div>

              {/* Row 4: Website URL */}
              <div>
                <label htmlFor="websiteUrl" className="block text-xs font-bold text-white mb-1.5">
                  Website URL <span className="text-zinc-400 font-normal">(Optional)</span>
                </label>
                <div className="relative">
                  <Globe className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="url"
                    id="websiteUrl"
                    name="websiteUrl"
                    value={formData.websiteUrl}
                    onChange={handleInputChange}
                    placeholder="https://yourcompany.com"
                    className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-black border text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors ${
                      errors.websiteUrl ? 'border-rose-500 font-semibold' : 'border-white/20 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50'
                    }`}
                  />
                </div>
                {errors.websiteUrl && (
                  <p className="text-xs text-rose-400 font-semibold mt-1">{errors.websiteUrl}</p>
                )}
              </div>

              {/* Row 5: Interested Services */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-white">
                  Interested Services <span className="text-zinc-400">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {SERVICE_OPTIONS.map((srv) => {
                    const isChecked = formData.interestedServices.includes(srv);
                    return (
                      <button
                        type="button"
                        key={srv}
                        onClick={() => toggleService(srv)}
                        className={`p-3 rounded-xl border text-left text-xs font-bold flex items-center justify-between transition-all ${
                          isChecked
                            ? 'bg-blue-600/15 text-white border-blue-500 shadow-sm shadow-blue-500/10'
                            : 'bg-zinc-900/60 text-zinc-300 border-white/10 hover:border-white/30'
                        }`}
                      >
                        <span>{srv}</span>
                        <div
                          className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                            isChecked ? 'bg-blue-600 text-white border-blue-600' : 'border-zinc-500 bg-black'
                          }`}
                        >
                          {isChecked && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
                {errors.interestedServices && (
                  <p className="text-xs text-rose-400 font-semibold mt-1">{errors.interestedServices}</p>
                )}
              </div>

              {/* Row 6: Preferred Contact Method */}
              <div>
                <label className="block text-xs font-bold text-white mb-1.5">
                  Preferred Contact Method
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {(['WhatsApp', 'Phone', 'Email'] as const).map((method) => {
                    const isSelected = formData.preferredContact === method;

                    let selectedStyle = 'bg-white text-black border-white shadow-md';
                    let iconColor = 'text-black';

                    if (isSelected) {
                      if (method === 'WhatsApp') {
                        selectedStyle = 'bg-emerald-500/20 text-emerald-300 border-emerald-500 shadow-sm shadow-emerald-500/20';
                        iconColor = 'text-emerald-400';
                      } else if (method === 'Phone') {
                        selectedStyle = 'bg-blue-500/20 text-blue-300 border-blue-500 shadow-sm shadow-blue-500/20';
                        iconColor = 'text-blue-400';
                      } else {
                        selectedStyle = 'bg-violet-500/20 text-violet-300 border-violet-500 shadow-sm shadow-violet-500/20';
                        iconColor = 'text-violet-400';
                      }
                    }

                    return (
                      <button
                        type="button"
                        key={method}
                        onClick={() => setFormData((prev) => ({ ...prev, preferredContact: method }))}
                        className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                          isSelected
                            ? selectedStyle
                            : 'bg-black text-zinc-300 border-white/20 hover:border-white'
                        }`}
                      >
                        {method === 'WhatsApp' && <MessageSquare className={`w-3.5 h-3.5 ${iconColor}`} />}
                        {method === 'Phone' && <PhoneCall className={`w-3.5 h-3.5 ${iconColor}`} />}
                        {method === 'Email' && <Mail className={`w-3.5 h-3.5 ${iconColor}`} />}
                        <span>{method}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 7: Additional Requirements */}
              <div>
                <label htmlFor="additionalRequirements" className="block text-xs font-bold text-white mb-1.5">
                  Additional Requirements / Specific Goals <span className="text-zinc-400 font-normal">(Optional)</span>
                </label>
                <textarea
                  id="additionalRequirements"
                  name="additionalRequirements"
                  rows={3}
                  value={formData.additionalRequirements}
                  onChange={handleInputChange}
                  placeholder="Tell us about your current CRM, telephony tools, primary language needs, or specific appointment scheduling requirements..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-white/20 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-colors"
                />
              </div>

              {/* Row 8: Consent Checkbox */}
              <div className="pt-2">
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={formData.consent}
                    onChange={handleInputChange}
                    className="mt-1 w-4 h-4 rounded border-white/30 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-xs text-zinc-300 leading-relaxed font-medium">
                    I agree to the{' '}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        if (onOpenPrivacy) onOpenPrivacy();
                      }}
                      className="text-white font-bold underline hover:text-blue-400"
                    >
                      Privacy Policy
                    </button>{' '}
                    and authorize DevDoes to contact me via phone, WhatsApp, or email to schedule and provide my requested product demo.
                  </span>
                </label>
                {errors.consent && (
                  <p className="text-xs text-rose-400 font-semibold mt-1">{errors.consent}</p>
                )}
              </div>

              {/* Submit CTA Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-base font-black text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 hover:from-blue-500 hover:to-indigo-500 shadow-xl shadow-blue-600/25 border border-blue-400/30 transition-all duration-150 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin text-white" />
                      <span>Recording Your Demo Request...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 text-white" />
                      <span>Request My Free Demo</span>
                    </>
                  )}
                </button>
              </div>

              {/* Confidentiality notice */}
              <div className="flex items-center justify-center gap-2 text-xs text-zinc-400 text-center pt-2 font-medium">
                <ShieldCheck className="w-4 h-4 text-white" />
                <span>Your business information is strictly confidential. Never sold or shared.</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
