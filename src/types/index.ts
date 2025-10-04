export interface User {
  id: string;
  name: string;
  email: string;
  role: 'consumer' | 'admin' | 'legal';
  avatar?: string;
}

export interface Complaint {
  id: string;
  title: string;
  description: string;
  category: 'refund' | 'defective_product' | 'delayed_service' | 'billing' | 'warranty' | 'other';
  status: 'draft' | 'submitted' | 'under_review' | 'investigating' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  createdAt: string;
  updatedAt: string;
  userId: string;
  assignedTo?: string;
  documents: Document[];
  timeline: TimelineEvent[];
  prediction?: PredictionResult;
  estimatedResolution?: string;
  tags: string[];
}

export interface Document {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadedAt: string;
  url?: string;
}

export interface TimelineEvent {
  id: string;
  timestamp: string;
  type: 'status_change' | 'comment' | 'document_upload' | 'assignment' | 'prediction_update';
  description: string;
  actor: string;
  details?: any;
}

export interface PredictionResult {
  outcome: 'favorable' | 'partial' | 'unfavorable';
  confidence: number;
  estimatedDuration: string;
  factors: string[];
  recommendations: string[];
  similarCases: number;
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: string;
  suggestions?: string[];
  relatedComplaint?: string;
}

export interface DashboardStats {
  totalComplaints: number;
  resolvedComplaints: number;
  avgResolutionTime: string;
  successRate: number;
  activeComplaints: number;
  pendingReview: number;
}

export interface LegalResource {
  id: string;
  title: string;
  type: 'template' | 'guide' | 'law' | 'precedent';
  category: string;
  description: string;
  downloadUrl?: string;
  lastUpdated: string;
}

export type UserRole = 'consumer' | 'admin' | 'legal';