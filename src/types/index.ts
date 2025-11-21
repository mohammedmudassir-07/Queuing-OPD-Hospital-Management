export interface User {
  id: string;
  username: string;
  role: 'admin' | 'patient';
  name: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  contact: string;
  symptoms: string;
  department: string;
  dateOfVisit: string;
  queueNumber: number;
  status: 'waiting' | 'in-progress' | 'completed' | 'admitted';
  admissionStatus?: 'admitted' | 'discharged' | null;
  bedNumber?: string;
}

export interface Bed {
  id: string;
  number: string;
  type: 'general' | 'icu' | 'emergency';
  status: 'available' | 'occupied' | 'maintenance';
  patientId?: string;
  ward?: string;
}

export interface Staff {
  id: string;
  name: string;
  department: string;
  role: string;
  status: 'available' | 'busy' | 'off-duty';
}

export interface HospitalStats {
  totalPatients: number;
  availableBeds: number;
  currentQueue: number;
  dischargesToday: number;
  admissionsByDepartment: Record<string, number>;
  opdVisitsPerDay: Record<string, number>;
  bedUsageTrend: Record<string, number>;
}