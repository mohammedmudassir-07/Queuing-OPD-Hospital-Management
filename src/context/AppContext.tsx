import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Patient, Bed, Staff, HospitalStats } from '../types';

interface Toast {
  id: string;
  type: 'success' | 'warning' | 'error';
  message: string;
}

interface AppContextType {
  user: User | null;
  patients: Patient[];
  beds: Bed[];
  staff: Staff[];
  stats: HospitalStats;
  theme: 'light' | 'dark';
  viewMode: 'mobile' | 'desktop';
  showLogin: boolean;
  toasts: Toast[];
  login: (username: string, password: string) => boolean;
  logout: () => void;
  addPatient: (patient: Omit<Patient, 'id' | 'queueNumber' | 'status'>) => void;
  admitPatient: (patientId: string, bedId: string) => void;
  dischargePatient: (patientId: string) => void;
  updatePatientStatus: (patientId: string, status: 'waiting' | 'in-progress' | 'completed') => void;
  addStaff: (staff: Omit<Staff, 'id'>) => void;
  toggleTheme: () => void;
  toggleViewMode: () => void;
  setShowLogin: (show: boolean) => void;
  showToast: (type: 'success' | 'warning' | 'error', message: string) => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const DEPARTMENTS = ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Emergency', 'General Medicine'];

const initialBeds: Bed[] = [
  ...Array.from({ length: 20 }, (_, i) => ({
    id: `bed-${i + 1}`,
    number: `G${i + 1}`,
    type: 'general' as const,
    status: (Math.random() > 0.7 ? 'occupied' : 'available') as 'occupied' | 'available',
  })),
  ...Array.from({ length: 10 }, (_, i) => ({
    id: `icu-${i + 1}`,
    number: `ICU${i + 1}`,
    type: 'icu' as const,
    status: (Math.random() > 0.6 ? 'occupied' : 'available') as 'occupied' | 'available',
  })),
  ...Array.from({ length: 5 }, (_, i) => ({
    id: `er-${i + 1}`,
    number: `ER${i + 1}`,
    type: 'emergency' as const,
    status: (Math.random() > 0.8 ? 'occupied' : 'available') as 'occupied' | 'available',
  })),
];

const initialStaff: Staff[] = [
  { id: '1', name: 'Dr. Sarah Johnson', department: 'Cardiology', role: 'Doctor', status: 'available' },
  { id: '2', name: 'Dr. Michael Chen', department: 'Neurology', role: 'Doctor', status: 'busy' },
  { id: '3', name: 'Nurse Emma Wilson', department: 'Emergency', role: 'Nurse', status: 'available' },
  { id: '4', name: 'Dr. James Smith', department: 'Orthopedics', role: 'Doctor', status: 'available' },
];

const initialPatients: Patient[] = [
  {
    id: '1',
    name: 'John Doe',
    age: 35,
    gender: 'male',
    contact: '+1234567890',
    symptoms: 'Chest pain',
    department: 'Cardiology',
    dateOfVisit: new Date().toISOString().split('T')[0],
    queueNumber: 1,
    status: 'in-progress',
  },
  {
    id: '2',
    name: 'Jane Smith',
    age: 28,
    gender: 'female',
    contact: '+1234567891',
    symptoms: 'Headache',
    department: 'Neurology',
    dateOfVisit: new Date().toISOString().split('T')[0],
    queueNumber: 2,
    status: 'waiting',
  },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [patients, setPatients] = useState<Patient[]>(initialPatients);
  const [beds, setBeds] = useState<Bed[]>(initialBeds);
  const [staff, setStaff] = useState<Staff[]>(initialStaff);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [viewMode, setViewMode] = useState<'mobile' | 'desktop'>('desktop');
  const [showLogin, setShowLogin] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const stats: HospitalStats = {
    totalPatients: patients.filter(p => p.status !== 'completed' && p.admissionStatus !== 'discharged').length,
    availableBeds: beds.filter(bed => bed.status === 'available').length,
    currentQueue: patients.filter(p => p.status === 'waiting' && p.admissionStatus !== 'discharged').length,
    dischargesToday: patients.filter(p => p.admissionStatus === 'discharged').length,
    admissionsByDepartment: DEPARTMENTS.reduce((acc, dept) => ({
      ...acc,
      [dept]: patients.filter(p => p.department === dept).length
    }), {}),
    opdVisitsPerDay: {
      'Mon': 45, 'Tue': 52, 'Wed': 38, 'Thu': 61, 'Fri': 55, 'Sat': 33, 'Sun': 28
    },
    bedUsageTrend: {
      'Jan': 75, 'Feb': 82, 'Mar': 68, 'Apr': 91, 'May': 78, 'Jun': 85
    }
  };

  const login = (username: string, password: string): boolean => {
    if (username === 'admin' && password === 'admin123') {
      setUser({ id: '1', username, role: 'admin', name: 'Administrator' });
      return true;
    }
    if (username === 'patient' && password === 'patient123') {
      setUser({ id: '2', username, role: 'patient', name: 'Patient User' });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  const addPatient = (patientData: Omit<Patient, 'id' | 'queueNumber' | 'status'>) => {
    const waitingPatients = patients.filter(p => p.status === 'waiting' && p.admissionStatus !== 'discharged');
    const nextQueueNumber = waitingPatients.length > 0 
      ? Math.max(...waitingPatients.map(p => p.queueNumber)) + 1 
      : 1;
    
    const newPatient: Patient = {
      ...patientData,
      id: Date.now().toString(),
      queueNumber: nextQueueNumber,
      status: 'waiting',
    };
    setPatients(prev => [...prev, newPatient]);
  };

  const admitPatient = (patientId: string, bedId: string) => {
    const patient = patients.find(p => p.id === patientId);
    const bed = beds.find(b => b.id === bedId);
    
    // First update the patient status
    setPatients(prev => {
      const updatedPatients = prev.map(p => 
        p.id === patientId ? { 
          ...p, 
          admissionStatus: 'admitted' as const, 
          status: 'admitted' as const, // Keep them trackable but out of queue
          bedNumber: bed?.number 
        } : p
      );
      
      // Reassign queue numbers for remaining waiting patients
      const waitingPatients = updatedPatients
        .filter(p => p.status === 'waiting' && p.admissionStatus !== 'discharged')
        .sort((a, b) => a.queueNumber - b.queueNumber);
      
      return updatedPatients.map(p => {
        if (p.status === 'waiting' && p.admissionStatus !== 'discharged') {
          const newQueueNumber = waitingPatients.findIndex(wp => wp.id === p.id) + 1;
          return { ...p, queueNumber: newQueueNumber };
        }
        return p;
      });
    });
    
    setBeds(prev => prev.map(b => 
      b.id === bedId ? { ...b, status: 'occupied', patientId } : b
    ));
    
    showToast('success', `${patient?.name} has been admitted to bed ${bed?.number}`);
  };

  const dischargePatient = (patientId: string) => {
    const patient = patients.find(p => p.id === patientId);
    if (patient?.bedNumber) {
      setBeds(prev => prev.map(b => 
        b.number === patient.bedNumber ? { ...b, status: 'available', patientId: undefined } : b
      ));
    }
    
    // Update patient status and reassign queue numbers
    setPatients(prev => {
      const updatedPatients = prev.map(p => 
        p.id === patientId ? { 
          ...p, 
          admissionStatus: 'discharged' as const, 
          status: 'completed' as const, // Update status to remove from queue
          bedNumber: undefined 
        } : p
      );
      
      // Reassign queue numbers for remaining waiting patients
      const waitingPatients = updatedPatients
        .filter(p => p.status === 'waiting' && p.admissionStatus !== 'discharged')
        .sort((a, b) => a.queueNumber - b.queueNumber);
      
      return updatedPatients.map(p => {
        if (p.status === 'waiting' && p.admissionStatus !== 'discharged') {
          const newQueueNumber = waitingPatients.findIndex(wp => wp.id === p.id) + 1;
          return { ...p, queueNumber: newQueueNumber };
        }
        return p;
      });
    });
    
    showToast('success', `${patient?.name} has been discharged from ${patient?.bedNumber}`);
  };

  const updatePatientStatus = (patientId: string, status: 'waiting' | 'in-progress' | 'completed') => {
    const patient = patients.find(p => p.id === patientId);
    setPatients(prev => prev.map(p => 
      p.id === patientId ? { ...p, status } : p
    ));
    
    if (status === 'in-progress') {
      showToast('success', `${patient?.name} consultation started`);
    } else if (status === 'completed') {
      showToast('success', `${patient?.name} consultation completed`);
    }
  };

  const addStaff = (staffData: Omit<Staff, 'id'>) => {
    const newStaff: Staff = {
      ...staffData,
      id: Date.now().toString(),
    };
    setStaff(prev => [...prev, newStaff]);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const toggleViewMode = () => {
    setViewMode(prev => prev === 'mobile' ? 'desktop' : 'mobile');
  };

  const showToast = (type: 'success' | 'warning' | 'error', message: string) => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, type, message }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  return (
    <AppContext.Provider value={{
      user,
      patients,
      beds,
      staff,
      stats,
      theme,
      viewMode,
      showLogin,
      toasts,
      login,
      logout,
      addPatient,
      admitPatient,
      dischargePatient,
      updatePatientStatus,
      addStaff,
      toggleTheme,
      toggleViewMode,
      setShowLogin,
      showToast,
      removeToast,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};