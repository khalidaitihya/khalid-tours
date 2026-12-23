import {
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { InquiryStatus, Language, WhatsAppInquiry } from '../types/tour';

const INQUIRIES_COLLECTION = 'whatsapp_inquiries';

function buildInquiryId(): { id: string; refCode: string } {
  const random = Math.random()
    .toString(36)
    .slice(2, 8)
    .padEnd(6, 'X')
    .toUpperCase();
  const stamp = Date.now().toString(36).slice(-4).padStart(4, '0').toUpperCase();
  const refCode = `MMT-${stamp}${random}`;
  return {
    id: refCode.toLowerCase(),
    refCode,
  };
}

export interface LogInquiryInput {
  tourId: number;
  tourTitle: string;
  travelDate: string;
  guests: number;
  travelType: 'private' | 'small_group';
  estimatedEur: number;
  travelerName: string;
  pickupLocation: string;
  notes: string;
  language: Language;
}

/**
 * Logs a traveler's WhatsApp booking request to Firestore without blocking the WhatsApp redirect.
 */
export async function logWhatsAppInquiry(input: LogInquiryInput): Promise<void> {
  const { id, refCode } = buildInquiryId();
  const safeDate = /^\d{4}-\d{2}-\d{2}$/.test(input.travelDate)
    ? input.travelDate
    : new Date().toISOString().split('T')[0];

  const payload = {
    inquiryRef: refCode.slice(0, 24),
    tourId: Math.min(12, Math.max(1, Math.round(input.tourId))),
    tourTitle: input.tourTitle.trim().slice(0, 140) || 'Morocco Tour',
    travelDate: safeDate,
    guests: Math.min(20, Math.max(1, Math.round(input.guests))),
    travelType: input.travelType === 'small_group' ? 'small_group' : 'private',
    estimatedEur: Math.min(50000, Math.max(0, Number(input.estimatedEur) || 0)),
    travelerName: input.travelerName.trim().slice(0, 100),
    pickupLocation: input.pickupLocation.trim().slice(0, 160),
    notes: input.notes.trim().slice(0, 500),
    language: input.language === 'fr' ? 'fr' : 'en',
    status: 'new',
    partnerName: '',
    commissionEur: 0,
    adminNotes: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, INQUIRIES_COLLECTION, id), payload);
  } catch (error) {
    // Non-blocking for traveler UX; surface diagnostic info only in console
    console.warn('WhatsApp inquiry log skipped:', error);
  }
}

export async function fetchWhatsAppInquiries(): Promise<WhatsAppInquiry[]> {
  try {
    const q = query(
      collection(db, INQUIRIES_COLLECTION),
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...(docSnap.data() as Omit<WhatsAppInquiry, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, INQUIRIES_COLLECTION);
  }
}

export async function updateWhatsAppInquiry(
  inquiryId: string,
  updates: {
    status: InquiryStatus;
    partnerName: string;
    commissionEur: number;
    adminNotes: string;
  }
): Promise<void> {
  const path = `${INQUIRIES_COLLECTION}/${inquiryId}`;
  try {
    await updateDoc(doc(db, INQUIRIES_COLLECTION, inquiryId), {
      status: updates.status,
      partnerName: updates.partnerName.trim().slice(0, 100),
      commissionEur: Math.min(10000, Math.max(0, Number(updates.commissionEur) || 0)),
      adminNotes: updates.adminNotes.trim().slice(0, 500),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
