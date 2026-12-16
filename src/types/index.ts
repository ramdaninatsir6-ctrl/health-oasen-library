export type TabId = 'beranda' | 'pustaka' | 'event' | 'kontribusi' | 'tentang';

export type LibraryViewMode = 'text' | 'visual';

export type DeviceCategory = 'Mobile' | 'Tablet' | 'Desktop';

export type CategoryCode =
  | 'MED'
  | 'GIZ'
  | 'KIA'
  | 'PSI'
  | 'KLINIK'
  | 'P3K'
  | 'WHO'
  | 'INF';

export interface CategoryInfo {
  code: CategoryCode;
  label: string;
  shortLabel: string;
  fullChip: string;
  gradient: string;
  accentBadge: string;
  ringColor: string;
  surfaceTint: string;
}

export interface ClassificationItem {
  label: string;
  range: string;
  note?: string;
}

export interface ReferenceItem {
  authors: string;
  year: string;
  title: string;
  source: string;
  doiOrUrl: string;
  url: string;
}

export interface Flashcard {
  id: string;
  code: string; // e.g. MED-01
  category: CategoryCode;
  title: string;
  subtitle: string;
  summary: string;
  definition: string;
  classifications: ClassificationItem[];
  causes: string[];
  causalFlow: string[];
  prevention: string[];
  treatment: string[];
  doctorNote: string;
  references: ReferenceItem[];
  contributorName?: string;
  imageUrl?: string;
  updatedAt?: string;
  isCustom?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  isError?: boolean;
}

export type SubmissionStatus = 'pending' | 'approved';

export interface EnrichedDraft {
  subtitle: string;
  summary: string;
  definition: string;
  classifications: ClassificationItem[];
  causes: string[];
  causalFlow: string[];
  prevention: string[];
  treatment: string[];
  doctorNote: string;
  references: ReferenceItem[];
}

export interface Submission {
  id: string;
  senderName: string;
  category: CategoryCode;
  title: string;
  description: string;
  imageUrl?: string;
  createdAt: string;
  status: SubmissionStatus;
  publishedCode?: string;
  enrichedDraft?: EnrichedDraft;
}

export interface FeedbackItem {
  id: string;
  senderName: string;
  topic: string;
  message: string;
  createdAt: string;
  isRead: boolean;
}

export interface AboutContent {
  heroTag: string;
  heroTitle: string;
  intro: string;
  vision: string;
  mission: string[];
  editorialNote: string;
  contactEmail: string;
}

export interface ReadHistoryItem {
  cardId: string;
  code: string;
  title: string;
  category: CategoryCode;
  viewMode: LibraryViewMode;
  readAt: string; // ISO timestamp
}

export interface ChatHistoryEntry {
  id: string;
  question: string;
  answer: string;
  timestamp: string; // ISO timestamp
}

export interface VisitorAccessLog {
  id: string;
  visitedAt: string; // ISO timestamp real-time
  page: string;
  pageType: 'tab' | 'materi';
  deviceType: DeviceCategory;
  deviceDetail: string;
  sessionId: string;
}

export type EventCategory = 'Webinar' | 'Seminar' | 'Lokakarya' | 'Diskusi';

export type EventFormat = 'Online' | 'Offline' | 'Hybrid';

export type EventStatus = 'Terbuka' | 'Ditutup' | 'Selesai';

export interface EventItem {
  id: string;
  title: string;
  category: EventCategory;
  format: EventFormat;
  date: string; // YYYY-MM-DD
  time: string; // e.g. 09.00 – 11.30 WIB
  location: string; // Zoom Meeting / Aula ...
  organizer: string;
  speaker?: string;
  description: string;
  registrationUrl?: string;
  status: EventStatus;
  createdAt: string;
}

export type CollaborationStatus = 'pending' | 'approved';

export interface CollaborationRequest {
  id: string;
  name: string;
  affiliation: string; // Asal Jurusan / Instansi
  expertise: string; // Bidang Keahlian
  contact: string; // PRIVAT — hanya tampil di Dasbor Admin
  topic: string; // Topik Kolaborasi (tampil di publik saat disetujui)
  idea: string; // Detail Ide Kolaborasi (ditinjau Admin)
  status: CollaborationStatus;
  createdAt: string;
}

export interface PublicCollaboration {
  id: string;
  name: string;
  affiliation: string;
  expertise: string;
  topic: string;
  createdAt: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  text: string;
}
