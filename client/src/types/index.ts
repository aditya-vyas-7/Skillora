export type Role = 'learner' | 'creator' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar: string;
  title: string;
  location: string;
  learningStreak?: number;
  enrolledCourses?: string[];
  wishlist?: string[];
  bio?: string;
  totalStudents?: number;
  averageRating?: number;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl: string;
  completed?: boolean;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CourseResource {
  name: string;
  content: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  subtitle: string;
  category: 'Technology & AI' | 'UI/UX & Design' | 'Business & Finance' | 'Professional & Personal Readiness' | string;
  isOriginal: boolean;
  priceTier: 'free' | 'short_focused' | 'comprehensive' | 'advanced';
  price: number;
  originalPrice: number;
  discountPercent: number;
  rating: number;
  ratingCount: number;
  enrolledCount: number;
  level: string;
  language: string;
  durationMinutes: number;
  lastUpdated: string;
  thumbnail: string;
  previewVideoUrl: string;
  verifiedOutcomeBadge: string;
  status: 'published' | 'under_moderation' | 'rejected';
  instructor: {
    id: string;
    name: string;
    title: string;
    avatar: string;
    bio: string;
  };
  outcomes: string[];
  resource: CourseResource;
  quiz: QuizQuestion[];
  modules: Module[];
  reviews: Review[];
}

export interface PathwayMilestone {
  step: number;
  title: string;
  duration: string;
}

export interface Pathway {
  id: string;
  title: string;
  slug: string;
  description: string;
  badge: string;
  targetOutcome: string;
  courseIds: string[];
  regularPrice: number;
  bundlePrice: number;
  savingsPercent: number;
  totalDuration: string;
  studentCount: number;
  rating: number;
  milestones: PathwayMilestone[];
  courses?: Course[];
}

export interface Progress {
  userId: string;
  courseId: string;
  completedLessonIds: string[];
  progressPercent: number;
  quizPassed: boolean;
  quizScore: number | null;
  certificateIssued: boolean;
  certificateId: string | null;
  issuedDate?: string;
  updatedAt?: string;
}

export interface Transaction {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  courseId: string | null;
  pathwayId: string | null;
  courseTitle: string;
  itemType: 'course' | 'pathway';
  grossAmount: number;
  discountAmount: number;
  netPaid: number;
  couponCode: string | null;
  paymentMethod: string;
  isCreatorPromoted: boolean;
  creatorSharePercent: number;
  creatorEarnings: number;
  platformMarginPercent: number;
  platformEarnings: number;
  status: 'completed' | 'refund_requested' | 'refunded';
  refundReason?: string | null;
  createdAt: string;
}

export interface CertificateData {
  certificateId: string;
  issuedTo: string;
  courseTitle: string;
  instructorName: string;
  issuedDate: string;
  verificationUrl: string;
}
