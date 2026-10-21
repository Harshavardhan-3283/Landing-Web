export interface DemoEnquiry {
  id: string;
  fullName: string;
  businessName: string;
  workEmail: string;
  mobileNumber: string;
  industry: string;
  description?: string;
  callingRequirements?: string;
  websiteUrl?: string;
  monthlyLeadVolume: string;
  interestedServices: string[];
  additionalRequirements?: string;
  preferredContact: 'Phone' | 'WhatsApp' | 'Email';
  consent: boolean;
  createdAt: string;
  ipAddress?: string;
  userAgent?: string;
  sourcePage?: string;
  status: 'new' | 'contacted' | 'demo_scheduled' | 'closed';
}

export interface EnquirySubmissionInput {
  fullName: string;
  businessName: string;
  workEmail: string;
  mobileNumber: string;
  description?: string;
  callingRequirements?: string | string[];
  industry?: string;
  websiteUrl?: string;
  monthlyLeadVolume?: string;
  interestedServices?: string[];
  additionalRequirements?: string;
  preferredContact?: 'Phone' | 'WhatsApp' | 'Email';
  consent: boolean;
  sourcePage?: string;
  _hp_company?: string; // Honeypot field for spam prevention
}
