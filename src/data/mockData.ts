import { User, Complaint, ChatMessage, DashboardStats, LegalResource, PredictionResult } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Consumer',
    email: 'john@example.com',
    role: 'consumer',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: '2',
    name: 'Sarah Admin',
    email: 'sarah@cpai.com',
    role: 'admin',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: '3',
    name: 'David Legal',
    email: 'david@legal.com',
    role: 'legal',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?w=150&h=150&fit=crop&crop=face'
  }
];

export const mockComplaints: Complaint[] = [
  {
    id: 'CPL-2024-001',
    title: 'Defective Smartphone Not Replaced Under Warranty',
    description: 'Purchased a smartphone 3 months ago. The device started showing screen flickering issues within 2 weeks. Despite multiple visits to the service center, they refuse to replace the device claiming it\'s user damage.',
    category: 'defective_product',
    status: 'under_review',
    priority: 'high',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-18T14:20:00Z',
    userId: '1',
    assignedTo: '3',
    documents: [
      {
        id: 'doc1',
        name: 'purchase_receipt.pdf',
        type: 'application/pdf',
        size: 245760,
        uploadedAt: '2024-01-15T10:35:00Z'
      },
      {
        id: 'doc2',
        name: 'warranty_card.jpg',
        type: 'image/jpeg',
        size: 891234,
        uploadedAt: '2024-01-15T10:36:00Z'
      }
    ],
    timeline: [
      {
        id: 'tl1',
        timestamp: '2024-01-15T10:30:00Z',
        type: 'status_change',
        description: 'Complaint submitted',
        actor: 'John Consumer'
      },
      {
        id: 'tl2',
        timestamp: '2024-01-16T09:15:00Z',
        type: 'assignment',
        description: 'Assigned to legal expert David Legal',
        actor: 'Sarah Admin'
      },
      {
        id: 'tl3',
        timestamp: '2024-01-18T14:20:00Z',
        type: 'status_change',
        description: 'Status updated to Under Review',
        actor: 'David Legal'
      }
    ],
    prediction: {
      outcome: 'favorable',
      confidence: 78,
      estimatedDuration: '2-4 weeks',
      factors: [
        'Clear warranty violation',
        'Documented service center visits',
        'Strong consumer protection laws',
        'Similar successful cases'
      ],
      recommendations: [
        'Gather all service center visit records',
        'Document the defect with photos/videos',
        'Request written denial from service center',
        'Consider escalation to consumer forum'
      ],
      similarCases: 23
    },
    estimatedResolution: '2024-02-15',
    tags: ['warranty', 'electronics', 'replacement']
  },
  {
    id: 'CPL-2024-002',
    title: 'Flight Cancellation Refund Denied',
    description: 'My flight was cancelled due to technical issues, but the airline is refusing to provide a full refund and only offering future travel credits.',
    category: 'refund',
    status: 'investigating',
    priority: 'medium',
    createdAt: '2024-01-12T16:45:00Z',
    updatedAt: '2024-01-17T11:30:00Z',
    userId: '1',
    assignedTo: '2',
    documents: [
      {
        id: 'doc3',
        name: 'flight_booking.pdf',
        type: 'application/pdf',
        size: 156432,
        uploadedAt: '2024-01-12T16:50:00Z'
      },
      {
        id: 'doc4',
        name: 'cancellation_email.pdf',
        type: 'application/pdf',
        size: 87521,
        uploadedAt: '2024-01-12T16:52:00Z'
      }
    ],
    timeline: [
      {
        id: 'tl4',
        timestamp: '2024-01-12T16:45:00Z',
        type: 'status_change',
        description: 'Complaint submitted',
        actor: 'John Consumer'
      },
      {
        id: 'tl5',
        timestamp: '2024-01-14T10:20:00Z',
        type: 'assignment',
        description: 'Assigned to admin Sarah Admin',
        actor: 'System'
      },
      {
        id: 'tl6',
        timestamp: '2024-01-17T11:30:00Z',
        type: 'status_change',
        description: 'Investigation started',
        actor: 'Sarah Admin'
      }
    ],
    prediction: {
      outcome: 'favorable',
      confidence: 85,
      estimatedDuration: '1-3 weeks',
      factors: [
        'Clear airline responsibility',
        'Strong passenger rights regulations',
        'Well-documented cancellation',
        'High success rate for similar cases'
      ],
      recommendations: [
        'Reference passenger rights regulations',
        'Document all communication attempts',
        'File complaint with aviation authority',
        'Prepare for escalation if needed'
      ],
      similarCases: 47
    },
    estimatedResolution: '2024-02-07',
    tags: ['airline', 'refund', 'cancellation']
  },
  {
    id: 'CPL-2024-003',
    title: 'Online Order Delivery Delayed by 3 Weeks',
    description: 'Ordered furniture online with promised delivery in 5-7 business days. It\'s been 3 weeks and customer service is unresponsive.',
    category: 'delayed_service',
    status: 'resolved',
    priority: 'low',
    createdAt: '2024-01-05T09:20:00Z',
    updatedAt: '2024-01-20T15:45:00Z',
    userId: '1',
    assignedTo: '2',
    documents: [
      {
        id: 'doc5',
        name: 'order_confirmation.pdf',
        type: 'application/pdf',
        size: 234567,
        uploadedAt: '2024-01-05T09:25:00Z'
      }
    ],
    timeline: [
      {
        id: 'tl7',
        timestamp: '2024-01-05T09:20:00Z',
        type: 'status_change',
        description: 'Complaint submitted',
        actor: 'John Consumer'
      },
      {
        id: 'tl8',
        timestamp: '2024-01-08T14:30:00Z',
        type: 'assignment',
        description: 'Assigned to admin Sarah Admin',
        actor: 'System'
      },
      {
        id: 'tl9',
        timestamp: '2024-01-20T15:45:00Z',
        type: 'status_change',
        description: 'Case resolved - Full refund provided and compensation offered',
        actor: 'Sarah Admin'
      }
    ],
    prediction: {
      outcome: 'favorable',
      confidence: 92,
      estimatedDuration: '1-2 weeks',
      factors: [
        'Clear breach of delivery terms',
        'Documented timeline',
        'Consumer protection favors buyer',
        'Merchant\'s poor communication'
      ],
      recommendations: [
        'Document all communication attempts',
        'Reference original delivery promise',
        'Request compensation for inconvenience',
        'Consider chargeback if no response'
      ],
      similarCases: 31
    },
    estimatedResolution: '2024-01-22',
    tags: ['delivery', 'e-commerce', 'furniture']
  }
];

export const mockChatMessages: ChatMessage[] = [
  {
    id: '1',
    type: 'ai',
    content: 'Hello! I\'m your Consumer Protection AI Assistant. How can I help you today?',
    timestamp: '2024-01-20T10:00:00Z',
    suggestions: [
      'I have a defective product',
      'I need help with a refund',
      'My service was delayed',
      'File a new complaint'
    ]
  }
];

export const mockDashboardStats: DashboardStats = {
  totalComplaints: 1247,
  resolvedComplaints: 1089,
  avgResolutionTime: '12 days',
  successRate: 87.3,
  activeComplaints: 158,
  pendingReview: 42
};

export const mockLegalResources: LegalResource[] = [
  {
    id: 'lr1',
    title: 'Consumer Protection Act Guide',
    type: 'guide',
    category: 'General',
    description: 'Comprehensive guide to understanding your rights under the Consumer Protection Act',
    lastUpdated: '2024-01-15T00:00:00Z'
  },
  {
    id: 'lr2',
    title: 'Defective Product Complaint Template',
    type: 'template',
    category: 'Product Issues',
    description: 'Standard template for filing complaints about defective products',
    lastUpdated: '2024-01-10T00:00:00Z'
  },
  {
    id: 'lr3',
    title: 'Service Delay Compensation Guidelines',
    type: 'law',
    category: 'Service Issues',
    description: 'Legal guidelines for claiming compensation due to service delays',
    lastUpdated: '2024-01-08T00:00:00Z'
  }
];

// AI Response Patterns for different query types
export const aiResponsePatterns = {
  refund: {
    responses: [
      "I understand you're having trouble getting a refund. Let me help you understand your rights and the best approach.",
      "Refund issues can be frustrating. Based on your situation, here's what you should know...",
      "You may be entitled to a full refund depending on the circumstances. Let me guide you through this."
    ],
    suggestions: [
      "What type of purchase was this?",
      "When did you request the refund?",
      "Do you have proof of purchase?",
      "File a formal complaint"
    ]
  },
  defective_product: {
    responses: [
      "Dealing with a defective product can be stressful. Consumer protection laws are on your side here.",
      "For defective products, you typically have rights to replacement, repair, or refund. Let me explain your options.",
      "Product defects are covered under warranty and consumer protection laws. Here's what you can do..."
    ],
    suggestions: [
      "Is the product still under warranty?",
      "Have you contacted the manufacturer?",
      "Do you have purchase receipts?",
      "What specific defect occurred?"
    ]
  },
  delayed_service: {
    responses: [
      "Service delays can disrupt your plans significantly. You may be entitled to compensation.",
      "When services are delayed beyond promised timelines, you have several options for recourse.",
      "Delayed services often breach contract terms. Let me help you understand your rights."
    ],
    suggestions: [
      "What service was delayed?",
      "What was the original timeline?",
      "Have you received any communication?",
      "File a service delay complaint"
    ]
  }
};

export const getCurrentUser = (): User => mockUsers[0]; // Default to consumer for demo

export const getComplaintsByUser = (userId: string): Complaint[] => {
  return mockComplaints.filter(complaint => complaint.userId === userId);
};

export const getComplaintById = (id: string): Complaint | undefined => {
  return mockComplaints.find(complaint => complaint.id === id);
};