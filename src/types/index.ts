export type UserRole = 'siswa' | 'guru' | 'admin';

export interface UserProgress {
  materi: number;
  video: number;
  lkpd: number;
  latsol: number;
  evaluasi: number;
}

export interface User {
  id: string;
  username: string;
  password: string;
  name: string;
  role: UserRole;
  class?: string;
  nip?: string;
  avatar: string;
  sessionToken?: string | null;
  deviceId?: string | null;
  sessionUpdatedAt?: number;
  progress?: UserProgress;
  readAnnouncements?: string[];
  isApproved?: boolean; // false = menunggu persetujuan (ACC) admin, true/undefined = aktif
  createdAt?: number;
}

export interface Material {
  id: string;
  chapterCode?: string;
  title: string;
  badge: string;
  summary?: string;
  content: string;
  formula?: string;
  exampleCase?: string;
  fraction?: [number, number];
  fileUrl?: string;
  fileName?: string;
  fileType?: string;
  fileSize?: string;
}

export interface VideoLesson {
  id: string;
  title: string;
  duration: string;
  url: string;
  desc?: string;
}

export interface EssayQuestion {
  id: string;
  title: string;
  prompt: string;
  sampleAnswer?: string;
  discussion: string;
  weight: number;
  rubric?: string;
}

export interface LKPDItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  pdfFilename: string;
  pdfUrl?: string;
  objectives: string;
  questions: EssayQuestion[];
  updatedAt?: number;
}

export interface AntiCheatLogRecord {
  timestamp: string;
  incident: string;
  durationSeconds: number;
}

export interface AntiCheatReport {
  switchCount: number;
  totalLeaveSeconds: number;
  log: AntiCheatLogRecord[];
}

export interface LKPDEssayAnswer {
  textAnswer: string;
  photoUrl?: string;
  aiAnswer?: string;
  aiFeedback?: string;
  aiScore?: number;
  aiReviewStatus?: 'graded' | 'needs_review';
  imageStatus?: 'matched' | 'mismatch' | 'unreadable' | 'uncertain' | 'not_provided';
  imageSummary?: string;
}

export interface LKPDSubmission {
  id: string;
  studentId: string;
  studentName: string;
  studentClass: string;
  lkpdId: string;
  photoUrl: string;
  photoUrls?: string[];
  answers?: Record<string, LKPDEssayAnswer>;
  date: string;
  isAiEvaluated?: boolean;
  aiScore?: number;
  aiFeedback?: string;
  teacherScore: number | null;
  teacherFeedback: string;
  antiCheat?: AntiCheatReport;
  status: 'Terkumpul' | 'Dinilai';
}

export interface LatsolQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  points: number;
}

export interface LatsolRoom {
  id: string;
  title: string;
  topic: string;
  badge: string;
  durationSeconds: number;
  isLockedByTeacher: boolean;
  questions: LatsolQuestion[];
}

export interface LatsolSubmission {
  id: string;
  studentId: string;
  studentName: string;
  studentClass: string;
  roomId: string;
  roomTitle: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  answers: Record<string, number>;
  timeSpentSeconds: number;
  date: string;
  antiCheat?: AntiCheatReport;
}

export interface EvaluationSubmission {
  id: string;
  studentId: string;
  studentName: string;
  studentClass: string;
  date: string;
  score: number;
  gradingStatus?: 'graded' | 'needs_review';
  aiEvaluation?: {
    totalScore: number;
    overallFeedback: string;
    perQuestion: Record<string, {
      score: number;
      maxScore: number;
      reviewStatus: 'graded' | 'needs_review';
      imageStatus: 'matched' | 'mismatch' | 'unreadable' | 'uncertain' | 'not_provided';
      imageSummary: string;
      diagnosa: string;
      conceptFeedback: string;
    }>;
  };
  textAnswers: Record<string, string>;
  photoProof: string;
  photoUrls?: string[];
  photoProofs?: Record<string, string>;
  teacherScore?: number | null;
  teacherFeedback?: string;
  antiCheat: AntiCheatReport;
  status: string;
}

export interface Announcement {
  id: string;
  title: string;
  date: string;
  author: string;
  content: string;
  isImportant?: boolean;
}

export interface Reflection {
  id: string;
  studentId?: string;
  studentName: string;
  studentClass?: string;
  date: string;
  emoji: string;
  easy: string;
  challenge: string;
}

export interface ScheduleItem {
  id: string;
  title: string;
  type: 'materi' | 'lkpd' | 'latsol' | 'evaluasi';
  topic: string;
  date: string;
  dueTime: string;
  status: 'Tersedia' | 'Segera' | 'Selesai';
  description: string;
}

export interface DatabaseState {
  system: {
    version: string;
    appName: string;
    school: string;
    subject: string;
  };
  settings: {
    soundEnabled: boolean;
    darkMode: boolean;
  };
  users: User[];
  deletedUserIds?: string[];
  deletedLkpdSubmissionIds?: string[];
  deletedEvaluationSubmissionIds?: string[];
  deletedLatsolSubmissionIds?: string[];
  excludedRekapUserIds?: string[];
  materials: Material[];
  videos: VideoLesson[];
  lkpdList: LKPDItem[];
  activeLkpdId?: string;
  lkpdUpdatedAt?: number;
  contentUpdatedAt?: number;
  lkpdSubmissions: LKPDSubmission[];
  latsolRooms: LatsolRoom[];
  latsolSubmissions: LatsolSubmission[];
  evaluationDurationMinutes?: number;
  lkpdDurationMinutes?: number;
  evaluationQuestions: EssayQuestion[];
  evaluationSubmissions: EvaluationSubmission[];
  announcements: Announcement[];
  reflections: Reflection[];
  schedules: ScheduleItem[];
}
