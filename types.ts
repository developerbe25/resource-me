export enum UserRole {
  CUSTOMER = 'CUSTOMER',
  BUYER = 'BUYER',
  SUPPLIER = 'SUPPLIER',
  ADMIN = 'ADMIN'
}

export enum ProjectStatus {
  DRAFT = 'Draft',
  PENDING_ASSIGNMENT = 'Pending Assignment',
  IN_PROGRESS = 'In Progress', // Discovery/Collaboration
  TENDER_OPEN = 'Tender Execution',
  EVALUATION = 'Evaluation',
  PENDING_RELEASE = 'Pending Release', // Escrow
  COMPLETED = 'Completed',
  DISPUTED = 'Disputed'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  companyName?: string;
  balance: number;
  escrowBalance: number;
  kycStatus?: 'PENDING' | 'VERIFIED' | 'REJECTED';
}

export interface Service {
  id: string;
  title: string;
  description: string;
  price: number; // in credits
  icon: string;
  sla: string;
  type: 'RFX' | 'SIMPLE' | 'CONSULTING';
  qualificationLevel?: 'VERIFIED' | 'PENDING' | 'NOT_SUBMITTED'; // Added for filtering
}

export interface Project {
  id: string;
  title: string;
  serviceId: string;
  status: ProjectStatus;
  createdAt: string;
  aiSummary?: string;
  budget?: string;
  category?: string;
  unspscCode?: string;
  escrowAmount?: number;
  assignedBuyerId?: string;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'CREDIT' | 'DEBIT';
}

export interface Supplier {
  id: string;
  name: string;
  location: string;
  rating: number;
  email?: string;
  phone?: string;
  category?: string;
  products?: string[];
  services?: string[];
  tier?: 'Silver' | 'Gold' | 'Platinum';
  joinedDate?: string;
}

export interface Bid {
  id: string;
  projectId: string;
  title?: string; // e.g., "Comprehensive Cloud Proposal"
  supplierName: string;
  location?: string; // e.g., "Berlin, Germany"
  submissionDate?: string;
  amount: number;
  technicalScore: number;
  status: 'SUBMITTED' | 'SHORTLISTED' | 'REJECTED' | 'WON';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  read: boolean;
  date: string;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  size: string;
  date: string;
}