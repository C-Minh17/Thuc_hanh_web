export interface Club {
  id: string;
  avatar: string;
  name: string;
  establishedDate: string; // ISO string
  description: string; // HTML string
  president: string;
  isActive: boolean;
}

export type RegistrationStatus = 'Pending' | 'Approved' | 'Rejected';

export interface Registration {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  gender: 'Male' | 'Female' | 'Other';
  address: string;
  forte: string;
  clubId: string;
  reason: string;
  status: RegistrationStatus;
  note?: string; // Reason for rejection
  createdAt: string; // ISO string
}

export interface ActionLog {
  id: string;
  action: string;
  timestamp: string;
  actor: string;
  details: string;
}
