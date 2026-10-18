import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { DemoEnquiry } from './types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'enquiries.json');

// Ensure data folder exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Ensure json file exists
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2), 'utf-8');
}

/**
 * Check if Firebase is configured via environment variables
 */
export function isFirebaseConfigured(): boolean {
  return Boolean(
    process.env.FIREBASE_PROJECT_ID &&
    (process.env.FIREBASE_API_KEY || process.env.FIREBASE_CLIENT_EMAIL)
  );
}

/**
 * Read all stored enquiries from the local persistent store
 */
export async function getLocalEnquiries(): Promise<DemoEnquiry[]> {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      return [];
    }
    const content = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(content || '[]') as DemoEnquiry[];
  } catch (error) {
    console.error('[Storage] Error reading local enquiries file:', error);
    return [];
  }
}

/**
 * Save enquiry to persistent storage
 * Returns the saved enquiry and the storage engine used.
 */
export async function saveEnquiry(enquiry: DemoEnquiry): Promise<{ success: boolean; storage: 'firestore' | 'local_file'; id: string }> {
  let firestoreSaved = false;

  // 1. Try Firebase Firestore if configured
  if (isFirebaseConfigured()) {
    try {
      const { initializeApp, getApps } = await import('firebase/app');
      const { getFirestore, collection, doc, setDoc } = await import('firebase/firestore');

      const firebaseConfig = {
        apiKey: process.env.FIREBASE_API_KEY,
        authDomain: process.env.FIREBASE_AUTH_DOMAIN,
        projectId: process.env.FIREBASE_PROJECT_ID,
        storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
        messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
        appId: process.env.FIREBASE_APP_ID,
      };

      const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
      const db = getFirestore(app);
      const enqRef = doc(collection(db, 'devdoes_landing_enquiries'), enquiry.id);
      
      await setDoc(enqRef, enquiry);
      firestoreSaved = true;
      console.log(`[Storage:Firestore] Saved enquiry ${enquiry.id}`);
    } catch (fbErr) {
      console.warn('[Storage:Firestore] Failed to write to Firestore, falling back to local file storage:', fbErr);
    }
  }

  // 2. Always persist to secure local file store (ensures zero data loss)
  try {
    const list = await getLocalEnquiries();
    list.unshift(enquiry);
    fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2), 'utf-8');
    console.log(`[Storage:Local] Successfully stored enquiry ${enquiry.id} (${enquiry.businessName})`);

    return {
      success: true,
      storage: firestoreSaved ? 'firestore' : 'local_file',
      id: enquiry.id,
    };
  } catch (fileErr) {
    console.error('[Storage:Local] Failed to save enquiry to disk:', fileErr);
    if (firestoreSaved) {
      return { success: true, storage: 'firestore', id: enquiry.id };
    }
    throw new Error('Database write error: Could not persist enquiry submission');
  }
}

/**
 * Update enquiry status (for team review)
 */
export async function updateEnquiryStatus(id: string, status: DemoEnquiry['status']): Promise<boolean> {
  const list = await getLocalEnquiries();
  const item = list.find((e) => e.id === id);
  if (!item) return false;
  item.status = status;
  fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2), 'utf-8');
  return true;
}
