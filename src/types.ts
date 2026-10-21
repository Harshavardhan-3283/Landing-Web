export interface EnquiryFormData {
  fullName: string;
  businessName: string;
  mobileNumber: string;
  businessEmail: string;
  callingRequirements?: string[] | string;
  monthlyLeadVolume?: string;
  description?: string;
  consent?: boolean;
  interestedIn?: string[];
  workEmail?: string;
  industry?: string;
  websiteUrl?: string;
  interestedServices?: string[];
  additionalRequirements?: string;
  preferredContact?: 'Phone' | 'WhatsApp' | 'Email';
  _hp_company: string; // Honeypot
}

export interface FormErrors {
  fullName?: string;
  businessName?: string;
  mobileNumber?: string;
  businessEmail?: string;
  callingRequirements?: string;
  monthlyLeadVolume?: string;
  description?: string;
  consent?: string;
  workEmail?: string;
  industry?: string;
  websiteUrl?: string;
  interestedIn?: string;
  interestedServices?: string;
  preferredContact?: string;
  general?: string;
}

export interface EnquiryRecord {
  id: string;
  fullName: string;
  businessName: string;
  workEmail: string;
  mobileNumber: string;
  industry: string;
  websiteUrl?: string;
  monthlyLeadVolume: string;
  interestedServices: string[];
  additionalRequirements?: string;
  preferredContact: 'Phone' | 'WhatsApp' | 'Email';
  consent: boolean;
  createdAt: string;
  status: 'new' | 'contacted' | 'demo_scheduled' | 'closed';
  storageEngine?: string;
}
