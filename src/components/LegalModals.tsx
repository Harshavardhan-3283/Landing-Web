import React from 'react';
import { X, Shield, FileText } from 'lucide-react';

interface LegalModalProps {
  isOpen: boolean;
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ isOpen, type, onClose }) => {
  if (!isOpen || !type) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-2xl max-h-[85vh] bg-[#0c101d] border border-white/15 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-left">
        {/* Header */}
        <div className="px-6 py-4 bg-[#090d18] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {type === 'privacy' ? (
              <Shield className="w-5 h-5 text-blue-400" />
            ) : (
              <FileText className="w-5 h-5 text-indigo-400" />
            )}
            <h3 className="text-lg font-bold text-white">
              {type === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-4 text-sm text-slate-300 leading-relaxed font-sans">
          {type === 'privacy' ? (
            <>
              <p className="text-xs font-mono text-slate-400">Effective Date: October 2026</p>
              <h4 className="text-base font-bold text-white">1. Information We Collect</h4>
              <p>
                When you request a demo or submit an enquiry through the DevDoes AI Calling CRM website, we collect the business information you explicitly provide, including your full name, work email address, mobile phone number, company name, industry, and project specifications.
              </p>

              <h4 className="text-base font-bold text-white">2. How We Use Your Data</h4>
              <p>
                The information collected is used exclusively for evaluating your enterprise requirements, contacting you regarding your requested consultation, and conducting customized demonstration sessions of our voice and WhatsApp calling platform.
              </p>

              <h4 className="text-base font-bold text-white">3. Telephony and Recording Consent</h4>
              <p>
                When participating in live audio agent tests or demo calls, audio sessions and spoken transcripts may be recorded solely for technical evaluation, model calibration, and client verification. You may request deletion of demo audio at any time.
              </p>

              <h4 className="text-base font-bold text-white">4. Data Security &amp; Sharing</h4>
              <p>
                We maintain appropriate administrative and technical controls to protect your submission records against unauthorized access. We do not sell, rent, or lease prospective lead contact lists to third-party marketing services.
              </p>
            </>
          ) : (
            <>
              <p className="text-xs font-mono text-slate-400">Effective Date: October 2026</p>
              <h4 className="text-base font-bold text-white">1. Service Scope</h4>
              <p>
                DevDoes AI Calling CRM provides autonomous AI telephony integration, WhatsApp automation workflows, and conversation management tools. This website is an informational and lead-generation portal for prospective business clients.
              </p>

              <h4 className="text-base font-bold text-white">2. Demo &amp; Evaluation Workflows</h4>
              <p>
                Submitting a demo request does not create a binding commercial contract. Service deployment, SLAs, telephony minutes, and pricing are defined under separate enterprise software agreements and statements of work.
              </p>

              <h4 className="text-base font-bold text-white">3. Telephony Compliance &amp; Acceptable Use</h4>
              <p>
                Clients utilizing DevDoes AI telephony platforms are responsible for ensuring that their automated calling lists comply with applicable telecom regulations, consent requirements (TRAI / DND / TCPA), and local operating laws.
              </p>

              <h4 className="text-base font-bold text-white">4. Intellectual Property</h4>
              <p>
                All trademarks, logos, audio workflows, and platform content displayed on this website are the proprietary property of DevDoes and its licensors.
              </p>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#090d18] border-t border-white/10 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
};
