import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { DemoEnquiry, EnquirySubmissionInput } from './types.js';
import { saveEnquiry, getLocalEnquiries, updateEnquiryStatus, isFirebaseConfigured } from './storage.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3002;
const ADMIN_SECRET_KEY = process.env.ADMIN_SECRET_KEY || 'devdoes-demo-admin-2026';

app.use(cors());
app.use(express.json());

// In-memory rate limiting map: ip -> last submission timestamp
const submissionRateLimits = new Map<string, number>();

/**
 * Basic email format validator
 */
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return emailRegex.test(email);
}

/**
 * Basic international phone number validator (allows +, digits, spaces, hyphens, min 7 digits)
 */
function isValidPhone(phone: string): boolean {
  const digitsOnly = phone.replace(/\D/g, '');
  return digitsOnly.length >= 7 && digitsOnly.length <= 16;
}

// Redirect root to Vite client
app.get('/', (_req: Request, res: Response) => {
  res.redirect('http://localhost:5000');
});

// Health check endpoint
app.get('/api/health', async (_req: Request, res: Response) => {
  try {
    const list = await getLocalEnquiries();
    res.json({
      status: 'healthy',
      service: 'DevDoes AI Calling CRM Enquiry API',
      timestamp: new Date().toISOString(),
      firebaseConfigured: isFirebaseConfigured(),
      totalEnquiries: list.length,
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Storage check failed' });
  }
});

// POST /api/enquiries — Main demo enquiry submission endpoint
app.post('/api/enquiries', async (req: Request, res: Response): Promise<void> => {
  try {
    const body: EnquirySubmissionInput = req.body;
    const clientIp = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || 'unknown';

    // 1. Anti-spam honeypot check
    // If the hidden honeypot field is filled, silently reject the bot submission
    if (body._hp_company && body._hp_company.trim().length > 0) {
      console.warn(`[Spam Prevention] Honeypot triggered from IP: ${clientIp}`);
      res.status(400).json({
        success: false,
        error: 'Invalid submission parameters detected.',
      });
      return;
    }

    // 2. Simple flood prevention (limit to 1 submission every 5 seconds per IP)
    const lastSubmitTime = submissionRateLimits.get(clientIp);
    const now = Date.now();
    if (lastSubmitTime && now - lastSubmitTime < 5000) {
      res.status(429).json({
        success: false,
        error: 'Too many submissions. Please wait a few moments before trying again.',
      });
      return;
    }
    submissionRateLimits.set(clientIp, now);

    // 3. Server-side validation
    const errors: Record<string, string> = {};

    if (!body.fullName || body.fullName.trim().length < 2) {
      errors.fullName = 'Full Name is required (minimum 2 characters).';
    }

    if (!body.businessName || body.businessName.trim().length < 2) {
      errors.businessName = 'Business Name is required.';
    }

    if (!body.workEmail || !isValidEmail(body.workEmail.trim())) {
      errors.workEmail = 'A valid work email address is required.';
    }

    if (!body.mobileNumber || !isValidPhone(body.mobileNumber.trim())) {
      errors.mobileNumber = 'A valid mobile/contact number with at least 7 digits is required.';
    }

    const callingReqs = Array.isArray(body.callingRequirements)
      ? body.callingRequirements.filter(Boolean).join(', ')
      : ((body.callingRequirements && body.callingRequirements.trim()) || '');
    const leadVol = (body.monthlyLeadVolume && body.monthlyLeadVolume.trim()) || '';
    const fullDesc = body.description ? body.description.trim() : '';

    if (!callingReqs) {
      errors.callingRequirements = 'Please select at least one calling requirement.';
    }

    if (!fullDesc || fullDesc.length < 2) {
      errors.description = 'Please describe what you are interested in (minimum 2 characters).';
    }

    if (body.consent !== true) {
      errors.consent = 'You must agree to proceed with the demo request.';
    }

    if (body.websiteUrl && body.websiteUrl.trim().length > 0) {
      const url = body.websiteUrl.trim();
      const urlPattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/i;
      if (!urlPattern.test(url)) {
        errors.websiteUrl = 'Please provide a valid website URL or leave it blank.';
      }
    }

    if (Object.keys(errors).length > 0) {
      res.status(400).json({
        success: false,
        error: 'Validation failed. Please correct the highlighted errors.',
        details: errors,
      });
      return;
    }

    // 4. Construct clean enquiry record
    const enquiryId = `DEMO-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    const newEnquiry: DemoEnquiry = {
      id: enquiryId,
      fullName: body.fullName.trim(),
      businessName: body.businessName.trim(),
      workEmail: body.workEmail.trim().toLowerCase(),
      mobileNumber: body.mobileNumber.trim(),
      description: fullDesc,
      callingRequirements: callingReqs || fullDesc,
      industry: (body.industry && body.industry.trim()) || 'Lead-Driven Business',
      websiteUrl: body.websiteUrl ? body.websiteUrl.trim() : undefined,
      monthlyLeadVolume: leadVol || 'Specified in requirements',
      interestedServices: (body.interestedServices && Array.isArray(body.interestedServices) && body.interestedServices.length > 0)
        ? body.interestedServices
        : [callingReqs || 'AI Calling Automation'],
      additionalRequirements: fullDesc,
      preferredContact: body.preferredContact || 'WhatsApp',
      consent: true,
      createdAt: new Date().toISOString(),
      ipAddress: clientIp,
      userAgent: req.headers['user-agent'] || 'unknown',
      sourcePage: body.sourcePage || 'DevDoes AI Calling CRM Landing Page',
      status: 'new',
    };

    // 5. Persist to storage
    const result = await saveEnquiry(newEnquiry);

    // 6. Return confirmed success response
    res.status(201).json({
      success: true,
      enquiryId: result.id,
      storageEngine: result.storage,
      message: 'Thank you! Your demo request has been securely recorded. Our solutions engineer will be in touch shortly.',
    });
  } catch (error: any) {
    console.error('[API] Enquiry submission failure:', error);
    res.status(500).json({
      success: false,
      error: 'An internal error occurred while saving your request. Please try again or contact us directly.',
      detail: process.env.NODE_ENV === 'development' ? error?.message : undefined,
    });
  }
});

// GET /api/enquiries — View stored enquiries (DevDoes team endpoint)
app.get('/api/enquiries', async (req: Request, res: Response): Promise<void> => {
  const authKey = req.headers['x-admin-key'] || req.query.key;
  if (!authKey || authKey !== ADMIN_SECRET_KEY) {
    res.status(401).json({
      success: false,
      error: 'Unauthorized. Provide valid X-Admin-Key or ?key= parameter to access team submissions.',
    });
    return;
  }

  try {
    const list = await getLocalEnquiries();
    res.json({
      success: true,
      count: list.length,
      enquiries: list,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Could not retrieve enquiries list' });
  }
});

// PATCH /api/enquiries/:id/status — Update enquiry status for team triage
app.patch('/api/enquiries/:id/status', async (req: Request, res: Response): Promise<void> => {
  const authKey = req.headers['x-admin-key'] || req.query.key;
  if (!authKey || authKey !== ADMIN_SECRET_KEY) {
    res.status(401).json({ success: false, error: 'Unauthorized.' });
    return;
  }

  const { id } = req.params;
  const { status } = req.body;

  const validStatuses: DemoEnquiry['status'][] = ['new', 'contacted', 'demo_scheduled', 'closed'];
  if (!validStatuses.includes(status)) {
    res.status(400).json({ success: false, error: 'Invalid status value.' });
    return;
  }

  const updated = await updateEnquiryStatus(id, status);
  if (!updated) {
    res.status(404).json({ success: false, error: 'Enquiry not found.' });
    return;
  }

  res.json({ success: true, message: `Enquiry status updated to ${status}` });
});

app.listen(PORT, () => {
  console.log(`[DevDoes API Server] Running on http://localhost:${PORT}`);
  console.log(`[DevDoes API Server] Storage ready. Firebase status: ${isFirebaseConfigured() ? 'Active' : 'Unconfigured (using persistent local store)'}`);
});
