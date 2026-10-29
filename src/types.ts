export interface EnquiryFormData {
  companyName: string;
  businessAddress: string;
  contactName: string;
  mobileNumber: string;
  businessEmail: string;
  monthlyLeadVolume: string;
  _hp_company: string; // Honeypot
}

export interface FormErrors {
  companyName?: string;
  businessAddress?: string;
  contactName?: string;
  mobileNumber?: string;
  businessEmail?: string;
  monthlyLeadVolume?: string;
  general?: string;
}

export interface EnquiryRecord {
  id: string;
  companyName: string;
  businessAddress: string;
  contactName: string;
  businessEmail: string;
  mobileNumber: string;
  monthlyLeadVolume: number | string;
  createdAt: string;
  status: string;
}
