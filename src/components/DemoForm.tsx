import React, { useState } from 'react';
import {
  Layers,
  CheckCircle2,
  ArrowRight,
  User,
  Building,
  Phone,
  Mail,
  MapPin,
  Hash,
  Loader2,
  AlertCircle,
  ShieldCheck,
  PhoneCall,
} from 'lucide-react';
import type { EnquiryFormData, FormErrors } from '../types';

interface DemoFormProps {
  onOpenPrivacy?: () => void;
}

const EMPTY_FORM: EnquiryFormData = {
  companyName: '',
  businessAddress: '',
  contactName: '',
  mobileNumber: '',
  businessEmail: '',
  monthlyLeadVolume: '',
  _hp_company: '',
};

export const DemoForm: React.FC<DemoFormProps> = ({ onOpenPrivacy }) => {
  const [formData, setFormData] = useState<EnquiryFormData>({ ...EMPTY_FORM });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [confirmedEnquiryId, setConfirmedEnquiryId] = useState('');
  const [apiErrorMessage, setApiErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState(
    'Your business enquiry has been submitted successfully. Our team will review your requirements and contact you soon.'
  );

  const validateForm = (): boolean => {
    const errs: FormErrors = {};

    if (!formData.companyName.trim() || formData.companyName.trim().length < 2) {
      errs.companyName = 'Business / Company Name is required.';
    }
    if (!formData.businessAddress.trim() || formData.businessAddress.trim().length < 5) {
      errs.businessAddress = 'Please enter a complete business address.';
    }
    if (!formData.contactName.trim() || formData.contactName.trim().length < 2) {
      errs.contactName = 'Contact Person Name is required (minimum 2 characters).';
    }

    const digitsOnly = formData.mobileNumber.replace(/\D/g, '');
    if (!formData.mobileNumber.trim() || digitsOnly.length < 7 || digitsOnly.length > 15) {
      errs.mobileNumber = 'Please enter a valid mobile number (7 to 15 digits).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!formData.businessEmail.trim() || !emailRegex.test(formData.businessEmail.trim())) {
      errs.businessEmail = 'Please provide a valid business email address.';
    }

    const volumeRaw = formData.monthlyLeadVolume.trim().replace(/,/g, '');
    if (!volumeRaw || !/^[1-9]\d*$/.test(volumeRaw)) {
      errs.monthlyLeadVolume = 'Enter a valid positive whole number for monthly calling minutes (e.g. 5000).';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    setApiErrorMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiErrorMessage(null);
    if (isSubmitting) return;
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const volume = parseInt(formData.monthlyLeadVolume.trim().replace(/,/g, ''), 10);
      const response = await fetch('/api/v1/business-enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          company_name: formData.companyName.trim(),
          business_address: formData.businessAddress.trim(),
          contact_name: formData.contactName.trim(),
          mobile_number: formData.mobileNumber.trim(),
          email_address: formData.businessEmail.trim().toLowerCase(),
          monthly_lead_volume: volume,
          source_page: window.location.href,
          _hp_company: formData._hp_company,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success) {
        const detail =
          typeof data?.detail === 'string'
            ? data.detail
            : data?.error || 'Failed to submit enquiry. Please try again.';
        throw new Error(detail);
      }

      setConfirmedEnquiryId(data.enquiry_id || data.enquiryId || 'RECEIVED');
      if (data.message) setSuccessMessage(data.message);
      setSubmissionSuccess(true);
      setFormData({ ...EMPTY_FORM });
      setErrors({});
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
    setFormData({ ...EMPTY_FORM });
    setErrors({});
    setApiErrorMessage(null);
  };

  const focusForm = () => {
    const input = document.getElementById('companyName');
    if (input) {
      input.focus();
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const fieldClass = (hasError?: string) =>
    `w-full pl-9 pr-3 py-2 rounded-lg bg-zinc-900 border text-xs text-white placeholder-zinc-500 focus:outline-none transition-colors ${
      hasError
        ? 'border-rose-500 bg-rose-950/20 text-rose-200'
        : 'border-white/15 focus:border-white focus:ring-1 focus:ring-white/30'
    }`;

  return (
    <section id="demo-form" className="py-10 sm:py-14 bg-white text-black relative border-t border-black/10 scroll-mt-20">
      <div className="absolute inset-0 bg-grid-light opacity-60 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center space-y-2 mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-black tracking-tight leading-tight">
            Book Your Free Setup Demo.
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 max-w-xl mx-auto font-medium">
            Lock in your turn-key AI voice calling setup. Fill in your details below and our team will configure a live simulation for your workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
          <div className="lg:col-span-5 w-full">
            <div className="rounded-2xl bg-zinc-950 border border-white/20 p-5 sm:p-6 shadow-xl text-left relative overflow-hidden">
              <div className="space-y-4">
                <div className="pb-0.5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl sm:text-4xl font-black text-white tracking-tight">
                      ₹3<span className="text-emerald-400 text-xl sm:text-2xl font-bold">/min</span>
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/20 flex items-center justify-center shrink-0">
                      <Layers className="w-4 h-4 text-zinc-200" />
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-white leading-tight">
                      Up to Full Setup at Once
                    </h4>
                  </div>

                  <ul className="text-xs sm:text-[13px] text-zinc-200 space-y-2 pt-0.5 font-medium">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Custom AI voice prompts &amp; dialogues</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>WhatsApp business &amp; calendar sync</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>End-to-end CRM lead triage configured</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={focusForm}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-black bg-white hover:bg-zinc-200 transition-colors shadow-md cursor-pointer"
                  >
                    <span>Book Free Setup Demo</span>
                    <ArrowRight className="w-3.5 h-3.5 text-black" />
                  </button>
                </div>

                <div className="pt-2.5 border-t border-white/10 text-[11px] text-zinc-400 space-y-1.5">
                  <div className="flex items-center gap-2 text-zinc-300">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>No locked contracts • Pay only for spoken minutes</span>
                  </div>
                  <p className="text-[10px] text-zinc-400 pl-5.5">
                    Our team configures and tests the complete voice engine before you go live.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 w-full">
            <div className="rounded-2xl bg-zinc-950 border border-white/20 p-5 sm:p-6 shadow-xl text-left text-white relative">
              {submissionSuccess ? (
                <div className="py-8 text-center space-y-6">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-mono font-bold text-emerald-400 tracking-wider uppercase">
                      Enquiry submitted
                    </span>
                    <h3 className="text-2xl font-black text-white">Thank you!</h3>
                    <p className="text-sm text-zinc-300 max-w-lg mx-auto font-medium">{successMessage}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-zinc-900 border border-white/10 max-w-md mx-auto text-left font-mono text-xs space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-zinc-400">Reference ID</span>
                      <span className="text-emerald-400 font-bold">{confirmedEnquiryId}</span>
                    </div>
                  </div>

                  <div className="max-w-md mx-auto text-left p-4 rounded-xl bg-blue-500/10 border border-blue-500/25 text-xs text-zinc-200 space-y-1.5 font-sans font-medium">
                    <h4 className="font-bold text-blue-300 text-sm flex items-center gap-1.5">
                      <PhoneCall className="w-4 h-4 text-blue-400" />
                      What happens next
                    </h4>
                    <p>1. Our team reviews your business requirements.</p>
                    <p>2. We prepare a tailored AI calling setup demo.</p>
                    <p>3. We contact you to schedule the walkthrough.</p>
                  </div>

                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-6 py-2.5 rounded-xl text-xs font-bold text-black bg-white hover:bg-zinc-200 transition-colors shadow-sm cursor-pointer"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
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

                  {apiErrorMessage && (
                    <div className="p-3 rounded-lg bg-rose-950/60 border border-rose-800 text-xs text-rose-300 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <div>
                        <h5 className="font-bold text-rose-200">Submission alert</h5>
                        <p className="mt-0.5 text-[11px] text-rose-300">{apiErrorMessage}</p>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="companyName" className="block text-[11px] font-bold text-zinc-300 mb-1">
                        Business / Company Name <span className="text-emerald-400">*</span>
                      </label>
                      <div className="relative">
                        <Building className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          id="companyName"
                          name="companyName"
                          value={formData.companyName}
                          onChange={handleInputChange}
                          placeholder="e.g. Apex Living Real Estate"
                          className={fieldClass(errors.companyName)}
                          required
                        />
                      </div>
                      {errors.companyName && (
                        <p className="text-[10px] text-rose-400 font-medium mt-0.5">{errors.companyName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contactName" className="block text-[11px] font-bold text-zinc-300 mb-1">
                        Contact Person Name <span className="text-emerald-400">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          id="contactName"
                          name="contactName"
                          value={formData.contactName}
                          onChange={handleInputChange}
                          placeholder="e.g. Harsha Vardhan"
                          className={fieldClass(errors.contactName)}
                          required
                        />
                      </div>
                      {errors.contactName && (
                        <p className="text-[10px] text-rose-400 font-medium mt-0.5">{errors.contactName}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="businessAddress" className="block text-[11px] font-bold text-zinc-300 mb-1">
                      Business Address <span className="text-emerald-400">*</span>
                    </label>
                    <div className="relative">
                      <MapPin className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-3" />
                      <textarea
                        id="businessAddress"
                        name="businessAddress"
                        value={formData.businessAddress}
                        onChange={handleInputChange}
                        placeholder="Street, city, state, postal code"
                        rows={2}
                        className={`${fieldClass(errors.businessAddress)} resize-none pt-2.5`}
                        required
                      />
                    </div>
                    {errors.businessAddress && (
                      <p className="text-[10px] text-rose-400 font-medium mt-0.5">{errors.businessAddress}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="mobileNumber" className="block text-[11px] font-bold text-zinc-300 mb-1">
                        Mobile Number <span className="text-emerald-400">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          id="mobileNumber"
                          name="mobileNumber"
                          value={formData.mobileNumber}
                          onChange={handleInputChange}
                          placeholder="+91 98450 12345"
                          className={fieldClass(errors.mobileNumber)}
                          required
                        />
                      </div>
                      {errors.mobileNumber && (
                        <p className="text-[10px] text-rose-400 font-medium mt-0.5">{errors.mobileNumber}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="businessEmail" className="block text-[11px] font-bold text-zinc-300 mb-1">
                        Business Email Address <span className="text-emerald-400">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          id="businessEmail"
                          name="businessEmail"
                          value={formData.businessEmail}
                          onChange={handleInputChange}
                          placeholder="you@company.com"
                          className={fieldClass(errors.businessEmail)}
                          required
                        />
                      </div>
                      {errors.businessEmail && (
                        <p className="text-[10px] text-rose-400 font-medium mt-0.5">{errors.businessEmail}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="monthlyLeadVolume" className="block text-[11px] font-bold text-zinc-300 mb-1">
                      Monthly calling minutes <span className="text-emerald-400">*</span>
                    </label>
                    <div className="relative">
                      <Hash className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="number"
                        id="monthlyLeadVolume"
                        name="monthlyLeadVolume"
                        min={1}
                        step={1}
                        inputMode="numeric"
                        value={formData.monthlyLeadVolume}
                        onChange={handleInputChange}
                        placeholder="e.g. 5000"
                        className={fieldClass(errors.monthlyLeadVolume)}
                        required
                      />
                    </div>
                    {errors.monthlyLeadVolume ? (
                      <p className="text-[10px] text-rose-400 font-medium mt-0.5">{errors.monthlyLeadVolume}</p>
                    ) : (
                      <p className="text-[10px] text-zinc-500 mt-0.5">Enter estimated monthly calling minutes as a whole number.</p>
                    )}
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-black bg-white hover:bg-zinc-200 shadow-lg transition-all duration-150 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-black" />
                          <span>Submitting…</span>
                        </>
                      ) : (
                        <>
                          <span>Book Free Setup Demo</span>
                          <ArrowRight className="w-3.5 h-3.5 text-black" />
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-center gap-1.5 text-[10px] text-zinc-400 text-center pt-0.5">
                    <ShieldCheck className="w-3 h-3 text-zinc-500" />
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
