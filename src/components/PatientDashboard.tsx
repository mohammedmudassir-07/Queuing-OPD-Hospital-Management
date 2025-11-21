import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StatsCard } from './StatsCard';
import { 
  Users, 
  Bed, 
  Clock, 
  TrendingUp, 
  Plus, 
  Calendar,
  Phone,
  User,
  Stethoscope,
  MapPin,
  CheckCircle,
  AlertCircle,
  XCircle
} from 'lucide-react';
import clsx from 'clsx';

export function PatientDashboard() {
  const { stats, patients, beds, addPatient, updatePatientStatus, showToast, theme, viewMode } = useApp();
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);
  const [showDischargedPatients, setShowDischargedPatients] = useState(false);
  const [showTotalPatients, setShowTotalPatients] = useState(false);
  const [showAvailableBeds, setShowAvailableBeds] = useState(false);
  const [showCurrentQueue, setShowCurrentQueue] = useState(false);
  const [showAdmittedPatients, setShowAdmittedPatients] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'male',
    contact: '',
    symptoms: '',
    department: '',
    dateOfVisit: new Date().toISOString().split('T')[0]
  });

  const departments = ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Emergency', 'General Medicine'];
  const queuePatients = patients
    .filter(p => p.status === 'waiting' && p.admissionStatus !== 'discharged')
    .sort((a, b) => a.queueNumber - b.queueNumber);
  const inProgressPatients = patients
    .filter(p => p.status === 'in-progress' && p.admissionStatus !== 'discharged');
  const admittedPatients = patients
    .filter(p => p.status === 'admitted' && p.admissionStatus === 'admitted')
    .sort((a, b) => new Date(b.dateOfVisit).getTime() - new Date(a.dateOfVisit).getTime());
  const dischargedPatients = patients
    .filter(p => p.admissionStatus === 'discharged')
    .sort((a, b) => new Date(b.dateOfVisit).getTime() - new Date(a.dateOfVisit).getTime());
  const activePatients = patients
    .filter(p => p.status !== 'completed' && p.admissionStatus !== 'discharged')
    .sort((a, b) => new Date(b.dateOfVisit).getTime() - new Date(a.dateOfVisit).getTime());
  const availableBedsDetailed = beds
    .filter(b => b.status === 'available')
    .sort((a, b) => a.type.localeCompare(b.type));
  const availableBedsByType = {
    general: beds.filter(b => b.type === 'general' && b.status === 'available').length,
    icu: beds.filter(b => b.type === 'icu' && b.status === 'available').length,
    emergency: beds.filter(b => b.type === 'emergency' && b.status === 'available').length,
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addPatient({
      ...formData,
      age: parseInt(formData.age),
      gender: formData.gender as 'male' | 'female' | 'other'
    });
    showToast('success', `Patient ${formData.name} added to queue successfully`);
    setFormData({
      name: '',
      age: '',
      gender: 'male',
      contact: '',
      symptoms: '',
      department: '',
      dateOfVisit: new Date().toISOString().split('T')[0]
    });
    setShowAddForm(false);
  };

  return (
    <div className={clsx(
      'max-w-7xl mx-auto space-y-6',
      viewMode === 'mobile' ? 'px-2' : 'px-4'
    )}>
      {/* Stats Cards */}
      <div className={clsx(
        'grid gap-4',
        viewMode === 'mobile' ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-5'
      )}>
        <StatsCard
          title="Total Patients Today"
          value={stats.totalPatients}
          icon={Users}
          color="blue"
          subtitle="Active cases • Click to view"
          onClick={() => setShowTotalPatients(true)}
        />
        <StatsCard
          title="Available Beds"
          value={stats.availableBeds}
          icon={Bed}
          color="green"
          subtitle="Ready for admission • Click to view"
          onClick={() => setShowAvailableBeds(true)}
        />
        <StatsCard
          title="Current Queue"
          value={stats.currentQueue}
          icon={Clock}
          color="yellow"
          subtitle="Waiting patients • Click to view"
          onClick={() => setShowCurrentQueue(true)}
        />
        <StatsCard
          title="Admitted Patients"
          value={admittedPatients.length}
          icon={Bed}
          color="green"
          subtitle="Currently admitted • Click to view"
          onClick={() => setShowAdmittedPatients(true)}
        />
        <StatsCard
          title="Discharges Today"
          value={stats.dischargesToday}
          icon={TrendingUp}
          color="purple"
          subtitle="Completed treatments • Click to view"
          onClick={() => setShowDischargedPatients(true)}
        />
      </div>

      {/* Quick Action & Alert Bar */}
      <div className={clsx(
        'rounded-xl p-4 transition-colors duration-300 border',
        queuePatients.length > 5 
          ? 'bg-red-50 border-red-200 dark:bg-red-900/10 dark:border-red-800/30'
          : Object.values(availableBedsByType).some(count => count < 3)
          ? 'bg-yellow-50 border-yellow-200 dark:bg-yellow-900/10 dark:border-yellow-800/30'
          : 'bg-green-50 border-green-200 dark:bg-green-900/10 dark:border-green-800/30'
      )}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {queuePatients.length > 5 ? (
              <AlertCircle className="w-6 h-6 text-red-500" />
            ) : Object.values(availableBedsByType).some(count => count < 3) ? (
              <AlertCircle className="w-6 h-6 text-yellow-500" />
            ) : (
              <CheckCircle className="w-6 h-6 text-green-500" />
            )}
            <div>
              <h4 className="font-semibold text-sm">
                {queuePatients.length > 5 
                  ? 'High Queue Alert' 
                  : Object.values(availableBedsByType).some(count => count < 3)
                  ? 'Low Bed Availability Warning'
                  : 'Hospital Status: Normal Operations'
                }
              </h4>
              <p className="text-xs opacity-70">
                {queuePatients.length > 5 
                  ? `${queuePatients.length} patients waiting • Consider adding more staff`
                  : Object.values(availableBedsByType).some(count => count < 3)
                  ? `Some wards running low on beds • Prepare for discharge planning`
                  : `${queuePatients.length} in queue • ${inProgressPatients.length} in consultation • ${Object.values(availableBedsByType).reduce((a, b) => a + b, 0)} beds available`
                }
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs font-medium">Last updated</p>
            <p className="text-xs opacity-60">{new Date().toLocaleTimeString()}</p>
          </div>
        </div>
      </div>

      {/* Add Patient Button */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Patient Services</h2>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-2 rounded-lg font-medium transition-all duration-300 hover:from-blue-600 hover:to-indigo-700 transform hover:scale-105 shadow-lg flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Patient</span>
        </button>
      </div>

      {/* Hospital Overview - Unified Tracking Dashboard */}
      <div className={clsx(
        'rounded-xl p-6 transition-colors duration-300',
        theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-lg border border-gray-100'
      )}>
        <h3 className="text-2xl font-semibold mb-6 flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg">
            <MapPin className="w-6 h-6 text-white" />
          </div>
          <span>Hospital Overview & Tracking</span>
        </h3>

        <div className={clsx(
          'grid gap-6',
          viewMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2'
        )}>
          {/* Real-time Queue Status */}
          <div className={clsx(
            'rounded-lg p-5 border transition-colors duration-300',
            theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
          )}>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold flex items-center space-x-2">
                <Clock className="w-5 h-5 text-blue-500" />
                <span>Current Queue Status</span>
              </h4>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-green-500 font-medium">Live</span>
                <span className="text-xs opacity-60">
                  ({queuePatients.length} waiting, {inProgressPatients.length} in consultation)
                </span>
              </div>
            </div>
            
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {queuePatients.length === 0 ? (
                <div className="text-center py-8">
                  <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-2" />
                  <p className={clsx(
                    'font-medium',
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  )}>
                    No patients in queue
                  </p>
                  <p className="text-sm opacity-60">All patients have been attended</p>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center mb-3 pb-2 border-b border-gray-300 dark:border-gray-600">
                    <span className="text-sm font-medium">Queue Position</span>
                    <span className="text-sm font-medium">Est. Wait Time</span>
                  </div>
                  
                  {/* Patients in Consultation */}
                  {inProgressPatients.length > 0 && (
                    <div className="mb-4">
                      <h5 className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-2">Currently in Consultation:</h5>
                      {inProgressPatients.map((patient) => (
                        <div key={patient.id} className={clsx(
                          'p-2 rounded-lg border mb-2',
                          'bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-800/30'
                        )}>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                              </div>
                              <div>
                                <p className="font-medium text-sm text-blue-700 dark:text-blue-300">{patient.name}</p>
                                <p className="text-xs text-blue-600 dark:text-blue-400">{patient.department}</p>
                              </div>
                            </div>
                            <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">In Progress</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {queuePatients.map((patient, index) => (
                    <div 
                      key={patient.id} 
                      className={clsx(
                        'p-3 rounded-lg border transition-all duration-300 hover:shadow-md cursor-pointer',
                        theme === 'dark' ? 'bg-gray-800 border-gray-600 hover:bg-gray-750' : 'bg-white border-gray-200 hover:bg-gray-50',
                        index === 0 ? 'ring-2 ring-blue-500/20' : '',
                        selectedPatient === patient.id ? 'ring-2 ring-blue-500' : ''
                      )}
                      onClick={() => setSelectedPatient(selectedPatient === patient.id ? null : patient.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={clsx(
                            'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold',
                            index === 0 ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
                          )}>
                            #{index + 1}
                          </div>
                          <div>
                            <p className="font-medium text-sm">{patient.name}</p>
                            <div className="flex items-center space-x-2">
                              <p className="text-xs opacity-70">{patient.department}</p>
                              {patient.admissionStatus && (
                                <span className={clsx(
                                  'px-1 py-0.5 rounded text-xs font-medium',
                                  patient.admissionStatus === 'admitted' 
                                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
                                    : patient.admissionStatus === 'discharged'
                                    ? 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
                                    : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
                                )}>
                                  {patient.admissionStatus}
                                </span>
                              )}
                            </div>
                            {selectedPatient === patient.id && (
                              <div className="mt-2 text-xs">
                                <p><span className="font-medium">Contact:</span> {patient.contact}</p>
                                <p><span className="font-medium">Symptoms:</span> {patient.symptoms}</p>
                                <p><span className="font-medium">Age:</span> {patient.age} years</p>
                                <div className="mt-2 flex space-x-2">
                                  {patient.status === 'waiting' && (
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        updatePatientStatus(patient.id, 'in-progress');
                                      }}
                                      className="px-2 py-1 bg-blue-500 text-white rounded text-xs hover:bg-blue-600 transition-colors"
                                    >
                                      Start Consultation
                                    </button>
                                  )}
                                  {patient.status === 'in-progress' && (
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        updatePatientStatus(patient.id, 'completed');
                                      }}
                                      className="px-2 py-1 bg-green-500 text-white rounded text-xs hover:bg-green-600 transition-colors"
                                    >
                                      Complete
                                    </button>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={clsx(
                            'px-2 py-1 rounded-full text-xs font-medium',
                            patient.status === 'waiting' 
                              ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                              : patient.status === 'in-progress'
                              ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
                              : 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                          )}>
                            {patient.status === 'waiting' ? 'Waiting' : 
                             patient.status === 'in-progress' ? 'In Progress' : 'Completed'}
                          </span>
                          <p className="text-xs mt-1 opacity-60">{(index + 1) * 15} min</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>

          {/* Admitted Patients Section */}
          <div className={clsx(
            'rounded-lg p-5 border transition-colors duration-300',
            theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
          )}>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold flex items-center space-x-2">
                <Bed className="w-5 h-5 text-green-500" />
                <span>Admitted Patients</span>
              </h4>
              <div className="flex items-center space-x-2">
                <span className="text-xs opacity-60">
                  ({admittedPatients.length} admitted)
                </span>
              </div>
            </div>
            
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {admittedPatients.length === 0 ? (
                <div className="text-center py-8">
                  <Bed className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className={clsx(
                    'font-medium',
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  )}>
                    No admitted patients
                  </p>
                  <p className="text-sm opacity-60">Patients will appear here once admitted</p>
                </div>
              ) : (
                admittedPatients.map((patient) => {
                  const assignedBed = beds.find(b => b.patientId === patient.id);
                  return (
                    <div 
                      key={patient.id} 
                      className={clsx(
                        'p-3 rounded-lg border transition-all duration-300',
                        'bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800/30'
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                            <Bed className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <p className="font-medium text-sm text-green-700 dark:text-green-300">{patient.name}</p>
                            <div className="flex items-center space-x-2">
                              <p className="text-xs text-green-600 dark:text-green-400">{patient.department}</p>
                              {assignedBed && (
                                <span className="px-1 py-0.5 rounded text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400">
                                  Bed {assignedBed.number} ({assignedBed.type})
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                              Admitted: {new Date(patient.dateOfVisit).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                            Admitted
                          </span>
                          {!assignedBed && (
                            <p className="text-xs mt-1 text-orange-600 dark:text-orange-400">Bed assignment pending</p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Total Patients Modal */}
      {showTotalPatients && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className={clsx(
            'rounded-xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto transition-colors duration-300',
            theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-xl'
          )}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold flex items-center space-x-2">
                <Users className="w-6 h-6 text-blue-500" />
                <span>Active Patients Today</span>
              </h3>
              <button
                onClick={() => setShowTotalPatients(false)}
                className={clsx(
                  'p-2 rounded-lg transition-colors duration-300',
                  theme === 'dark' 
                    ? 'hover:bg-gray-700 text-gray-400 hover:text-gray-200' 
                    : 'hover:bg-gray-100 text-gray-500 hover:text-gray-700'
                )}
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              {activePatients.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className={clsx(
                    'text-lg font-medium',
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  )}>
                    No active patients today
                  </p>
                  <p className="text-sm opacity-60 mt-1">
                    Active patients will appear here
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid gap-3">
                    {activePatients.map((patient, index) => (
                      <div key={patient.id} className={clsx(
                        'p-4 rounded-lg border transition-all duration-300',
                        theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
                      )}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center">
                              <span className="text-blue-600 dark:text-blue-400 font-semibold">
                                {patient.name.charAt(0).toUpperCase()}
                              </span>
                            </div>
                            <div>
                              <div className="flex items-center space-x-2">
                                <h4 className="font-semibold text-lg">{patient.name}</h4>
                                <span className={clsx(
                                  'px-2 py-1 rounded-full text-xs font-medium',
                                  patient.status === 'waiting' 
                                    ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                                    : patient.status === 'in-progress'
                                    ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
                                    : patient.admissionStatus === 'admitted'
                                    ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                                    : 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
                                )}>
                                  {patient.status === 'waiting' ? 'Waiting in Queue' : 
                                   patient.status === 'in-progress' ? 'In Consultation' :
                                   patient.admissionStatus === 'admitted' ? 'Admitted' : 'Active'}
                                </span>
                              </div>
                              <div className="flex items-center space-x-4 mt-1">
                                <p className="text-sm opacity-70">
                                  <span className="font-medium">Department:</span> {patient.department}
                                </p>
                                <p className="text-sm opacity-70">
                                  <span className="font-medium">Age:</span> {patient.age} years
                                </p>
                                {patient.status === 'waiting' && (
                                  <p className="text-sm opacity-70">
                                    <span className="font-medium">Queue #:</span> {patient.queueNumber}
                                  </p>
                                )}
                                {patient.bedNumber && (
                                  <p className="text-sm opacity-70">
                                    <span className="font-medium">Bed:</span> {patient.bedNumber}
                                  </p>
                                )}
                              </div>
                              <div className="flex items-center space-x-4 mt-1">
                                <p className="text-sm opacity-70">
                                  <span className="font-medium">Contact:</span> {patient.contact}
                                </p>
                              </div>
                              <p className="text-sm opacity-70 mt-1">
                                <span className="font-medium">Symptoms/Reason:</span> {patient.symptoms}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                              #{index + 1}
                            </p>
                            <p className="text-xs opacity-60 mt-1">
                              Visit: {new Date(patient.dateOfVisit).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/10 rounded-lg border border-blue-200 dark:border-blue-800/30">
                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className="font-semibold text-blue-800 dark:text-blue-300">
                          Patient Summary
                        </h5>
                        <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">
                          Total active patients: {activePatients.length}
                        </p>
                        <div className="flex space-x-4 mt-2 text-xs">
                          <span className="text-blue-600 dark:text-blue-400">
                            Waiting: {activePatients.filter(p => p.status === 'waiting').length}
                          </span>
                          <span className="text-blue-600 dark:text-blue-400">
                            In Progress: {activePatients.filter(p => p.status === 'in-progress').length}
                          </span>
                          <span className="text-blue-600 dark:text-blue-400">
                            Admitted: {activePatients.filter(p => p.admissionStatus === 'admitted').length}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                          {activePatients.length}
                        </p>
                        <p className="text-xs text-blue-600 dark:text-blue-400">
                          Active Cases
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Available Beds Modal */}
      {showAvailableBeds && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className={clsx(
            'rounded-xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto transition-colors duration-300',
            theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-xl'
          )}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold flex items-center space-x-2">
                <Bed className="w-6 h-6 text-green-500" />
                <span>Available Beds</span>
              </h3>
              <button
                onClick={() => setShowAvailableBeds(false)}
                className={clsx(
                  'p-2 rounded-lg transition-colors duration-300',
                  theme === 'dark' 
                    ? 'hover:bg-gray-700 text-gray-400 hover:text-gray-200' 
                    : 'hover:bg-gray-100 text-gray-500 hover:text-gray-700'
                )}
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-6">
              {availableBedsDetailed.length === 0 ? (
                <div className="text-center py-8">
                  <Bed className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className={clsx(
                    'text-lg font-medium',
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  )}>
                    No beds available
                  </p>
                  <p className="text-sm opacity-60 mt-1">
                    All beds are currently occupied
                  </p>
                </div>
              ) : (
                <>
                  {/* Group beds by type */}
                  {['general', 'icu', 'emergency'].map(wardType => {
                    const wardBeds = availableBedsDetailed.filter(bed => bed.type === wardType);
                    if (wardBeds.length === 0) return null;
                    
                    return (
                      <div key={wardType} className={clsx(
                        'p-4 rounded-lg border',
                        theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
                      )}>
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-lg font-semibold capitalize flex items-center space-x-2">
                            <div className={clsx(
                              'w-8 h-8 rounded-lg flex items-center justify-center',
                              wardType === 'general' ? 'bg-blue-100 dark:bg-blue-900/20' :
                              wardType === 'icu' ? 'bg-red-100 dark:bg-red-900/20' :
                              'bg-orange-100 dark:bg-orange-900/20'
                            )}>
                              <Bed className={clsx(
                                'w-4 h-4',
                                wardType === 'general' ? 'text-blue-600 dark:text-blue-400' :
                                wardType === 'icu' ? 'text-red-600 dark:text-red-400' :
                                'text-orange-600 dark:text-orange-400'
                              )} />
                            </div>
                            <span>{wardType} Ward</span>
                          </h4>
                          <span className="text-sm font-medium text-green-600 dark:text-green-400">
                            {wardBeds.length} Available
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-6 gap-3">
                          {wardBeds.map(bed => (
                            <div
                              key={bed.id}
                              className={clsx(
                                'p-3 rounded-lg border text-center transition-all duration-300 hover:shadow-md cursor-pointer',
                                'bg-green-50 border-green-200 text-green-700 hover:bg-green-100',
                                'dark:bg-green-900/20 dark:border-green-800/30 dark:text-green-400 dark:hover:bg-green-900/30'
                              )}
                              onClick={() => {
                                showToast('success', `Bed ${bed.number} selected for admission request`);
                              }}
                            >
                              <div className="font-semibold text-sm">{bed.number}</div>
                              <div className="text-xs opacity-70 mt-1">Available</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                  
                  <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/10 rounded-lg border border-green-200 dark:border-green-800/30">
                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className="font-semibold text-green-800 dark:text-green-300">
                          Bed Availability Summary
                        </h5>
                        <div className="flex space-x-4 mt-2 text-sm">
                          <span className="text-green-600 dark:text-green-400">
                            General: {availableBedsDetailed.filter(b => b.type === 'general').length}
                          </span>
                          <span className="text-green-600 dark:text-green-400">
                            ICU: {availableBedsDetailed.filter(b => b.type === 'icu').length}
                          </span>
                          <span className="text-green-600 dark:text-green-400">
                            Emergency: {availableBedsDetailed.filter(b => b.type === 'emergency').length}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                          {availableBedsDetailed.length}
                        </p>
                        <p className="text-xs text-green-600 dark:text-green-400">
                          Ready for Admission
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Current Queue Modal */}
      {showCurrentQueue && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className={clsx(
            'rounded-xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto transition-colors duration-300',
            theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-xl'
          )}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold flex items-center space-x-2">
                <Clock className="w-6 h-6 text-yellow-500" />
                <span>Current Queue</span>
              </h3>
              <button
                onClick={() => setShowCurrentQueue(false)}
                className={clsx(
                  'p-2 rounded-lg transition-colors duration-300',
                  theme === 'dark' 
                    ? 'hover:bg-gray-700 text-gray-400 hover:text-gray-200' 
                    : 'hover:bg-gray-100 text-gray-500 hover:text-gray-700'
                )}
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              {queuePatients.length === 0 ? (
                <div className="text-center py-8">
                  <Clock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className={clsx(
                    'text-lg font-medium',
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  )}>
                    No patients in queue
                  </p>
                  <p className="text-sm opacity-60 mt-1">
                    Queue will appear here when patients are waiting
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid gap-3">
                    {queuePatients.map((patient, index) => (
                      <div key={patient.id} className={clsx(
                        'p-4 rounded-lg border transition-all duration-300',
                        theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200',
                        index === 0 ? 'ring-2 ring-yellow-500/20' : ''
                      )}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className={clsx(
                              'w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold',
                              index === 0 ? 'bg-yellow-500 text-white' : 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400'
                            )}>
                              #{index + 1}
                            </div>
                            <div>
                              <div className="flex items-center space-x-2">
                                <h4 className="font-semibold text-lg">{patient.name}</h4>
                                {index === 0 && (
                                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400 rounded-full text-xs font-medium">
                                    Next
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center space-x-4 mt-1">
                                <p className="text-sm opacity-70">
                                  <span className="font-medium">Department:</span> {patient.department}
                                </p>
                                <p className="text-sm opacity-70">
                                  <span className="font-medium">Age:</span> {patient.age} years
                                </p>
                              </div>
                              <p className="text-sm opacity-70 mt-1">
                                <span className="font-medium">Symptoms:</span> {patient.symptoms}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium text-yellow-600 dark:text-yellow-400">
                              Est. {(index + 1) * 15} min
                            </p>
                            <p className="text-xs opacity-60 mt-1">
                              Contact: {patient.contact}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/10 rounded-lg border border-yellow-200 dark:border-yellow-800/30">
                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className="font-semibold text-yellow-800 dark:text-yellow-300">
                          Queue Summary
                        </h5>
                        <p className="text-sm text-yellow-600 dark:text-yellow-400 mt-1">
                          Total patients waiting: {queuePatients.length}
                        </p>
                        <p className="text-sm text-yellow-600 dark:text-yellow-400">
                          Estimated wait time for last patient: {queuePatients.length * 15} minutes
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                          {queuePatients.length}
                        </p>
                        <p className="text-xs text-yellow-600 dark:text-yellow-400">
                          Waiting Patients
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Admitted Patients Modal */}
      {showAdmittedPatients && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className={clsx(
            'rounded-xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto transition-colors duration-300',
            theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-xl'
          )}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold flex items-center space-x-2">
                <Bed className="w-6 h-6 text-green-500" />
                <span>Currently Admitted Patients ({admittedPatients.length})</span>
              </h3>
              <button
                onClick={() => setShowAdmittedPatients(false)}
                className={clsx(
                  'p-2 rounded-lg transition-colors duration-300',
                  theme === 'dark' 
                    ? 'hover:bg-gray-700 text-gray-400 hover:text-gray-200' 
                    : 'hover:bg-gray-100 text-gray-500 hover:text-gray-700'
                )}
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              {admittedPatients.length === 0 ? (
                <div className="text-center py-8">
                  <Bed className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className={clsx(
                    'text-lg font-medium mb-2',
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  )}>
                    No Admitted Patients
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Patients will appear here once they are admitted to beds
                  </p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {admittedPatients.map((patient) => {
                    const assignedBed = beds.find(b => b.patientId === patient.id);
                    return (
                      <div 
                        key={patient.id} 
                        className={clsx(
                          'p-4 rounded-lg border transition-all duration-300',
                          theme === 'dark' 
                            ? 'bg-gray-700 border-gray-600' 
                            : 'bg-green-50 border-green-200'
                        )}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-3">
                              <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                                <Bed className="w-5 h-5 text-white" />
                              </div>
                              <div>
                                <h4 className="font-semibold text-lg text-green-700 dark:text-green-300">
                                  {patient.name}
                                </h4>
                                <p className="text-green-600 dark:text-green-400">
                                  {patient.age} years • {patient.gender}
                                </p>
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                              <div>
                                <p className="text-gray-600 dark:text-gray-300">
                                  <strong>Department:</strong> {patient.department}
                                </p>
                                <p className="text-gray-600 dark:text-gray-300">
                                  <strong>Contact:</strong> {patient.contact}
                                </p>
                                <p className="text-gray-600 dark:text-gray-300">
                                  <strong>Symptoms:</strong> {patient.symptoms}
                                </p>
                              </div>
                              <div>
                                <p className="text-gray-600 dark:text-gray-300">
                                  <strong>Admission Date:</strong> {new Date(patient.dateOfVisit).toLocaleDateString()}
                                </p>
                                {assignedBed ? (
                                  <>
                                    <p className="text-gray-600 dark:text-gray-300">
                                      <strong>Bed:</strong> {assignedBed.number} ({assignedBed.type})
                                    </p>
                                    <p className="text-gray-600 dark:text-gray-300">
                                      <strong>Ward:</strong> {assignedBed.type === 'general' ? 'General Ward' : assignedBed.type === 'icu' ? 'ICU Ward' : 'Emergency Ward'}
                                    </p>
                                  </>
                                ) : (
                                  <p className="text-orange-600 dark:text-orange-400">
                                    <strong>Bed:</strong> Assignment pending
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex flex-col items-end space-y-2">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                              Admitted
                            </span>
                            {assignedBed && (
                              <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">
                                Bed {assignedBed.number}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Discharged Patients Modal */}
      {showDischargedPatients && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className={clsx(
            'rounded-xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto transition-colors duration-300',
            theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-xl'
          )}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold flex items-center space-x-2">
                <TrendingUp className="w-6 h-6 text-purple-500" />
                <span>Discharged Patients Today</span>
              </h3>
              <button
                onClick={() => setShowDischargedPatients(false)}
                className={clsx(
                  'p-2 rounded-lg transition-colors duration-300',
                  theme === 'dark' 
                    ? 'hover:bg-gray-700 text-gray-400 hover:text-gray-200' 
                    : 'hover:bg-gray-100 text-gray-500 hover:text-gray-700'
                )}
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              {dischargedPatients.length === 0 ? (
                <div className="text-center py-8">
                  <TrendingUp className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className={clsx(
                    'text-lg font-medium',
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  )}>
                    No patients discharged today
                  </p>
                  <p className="text-sm opacity-60 mt-1">
                    Discharged patients will appear here
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid gap-3">
                    {dischargedPatients.map((patient, index) => (
                      <div key={patient.id} className={clsx(
                        'p-4 rounded-lg border transition-all duration-300',
                        theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
                      )}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center">
                              <span className="text-purple-600 dark:text-purple-400 font-semibold">
                                {patient.name.charAt(0).toUpperCase()}
                              </span>
                            </div>
                            <div>
                              <div className="flex items-center space-x-2">
                                <h4 className="font-semibold text-lg">{patient.name}</h4>
                                <span className="px-2 py-1 bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400 rounded-full text-xs font-medium">
                                  Discharged
                                </span>
                              </div>
                              <div className="flex items-center space-x-4 mt-1">
                                <p className="text-sm opacity-70">
                                  <span className="font-medium">Department:</span> {patient.department}
                                </p>
                                <p className="text-sm opacity-70">
                                  <span className="font-medium">Age:</span> {patient.age} years
                                </p>
                                <p className="text-sm opacity-70">
                                  <span className="font-medium">Gender:</span> {patient.gender}
                                </p>
                              </div>
                              <div className="flex items-center space-x-4 mt-1">
                                <p className="text-sm opacity-70">
                                  <span className="font-medium">Contact:</span> {patient.contact}
                                </p>
                                {patient.bedNumber && (
                                  <p className="text-sm opacity-70">
                                    <span className="font-medium">Last Bed:</span> {patient.bedNumber}
                                  </p>
                                )}
                              </div>
                              <p className="text-sm opacity-70 mt-1">
                                <span className="font-medium">Symptoms/Reason:</span> {patient.symptoms}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium text-green-600 dark:text-green-400">
                              #{index + 1}
                            </p>
                            <p className="text-xs opacity-60 mt-1">
                              Visit Date: {new Date(patient.dateOfVisit).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 p-4 bg-purple-50 dark:bg-purple-900/10 rounded-lg border border-purple-200 dark:border-purple-800/30">
                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className="font-semibold text-purple-800 dark:text-purple-300">
                          Discharge Summary
                        </h5>
                        <p className="text-sm text-purple-600 dark:text-purple-400 mt-1">
                          Total patients discharged today: {dischargedPatients.length}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                          {dischargedPatients.length}
                        </p>
                        <p className="text-xs text-purple-600 dark:text-purple-400">
                          Completed Treatments
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Patient Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className={clsx(
            'rounded-xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto transition-colors duration-300',
            theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-xl'
          )}>
            <h3 className="text-xl font-semibold mb-4">Add New Patient</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 opacity-50" />
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className={clsx(
                      'w-full pl-10 pr-4 py-2 rounded-lg border transition-colors duration-300',
                      theme === 'dark' 
                        ? 'bg-gray-700 border-gray-600 text-white' 
                        : 'bg-white border-gray-300'
                    )}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Age</label>
                  <input
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData({...formData, age: e.target.value})}
                    className={clsx(
                      'w-full px-4 py-2 rounded-lg border transition-colors duration-300',
                      theme === 'dark' 
                        ? 'bg-gray-700 border-gray-600 text-white' 
                        : 'bg-white border-gray-300'
                    )}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Gender</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({...formData, gender: e.target.value})}
                    className={clsx(
                      'w-full px-4 py-2 rounded-lg border transition-colors duration-300',
                      theme === 'dark' 
                        ? 'bg-gray-700 border-gray-600 text-white' 
                        : 'bg-white border-gray-300'
                    )}
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Contact</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 opacity-50" />
                  <input
                    type="tel"
                    value={formData.contact}
                    onChange={(e) => setFormData({...formData, contact: e.target.value})}
                    className={clsx(
                      'w-full pl-10 pr-4 py-2 rounded-lg border transition-colors duration-300',
                      theme === 'dark' 
                        ? 'bg-gray-700 border-gray-600 text-white' 
                        : 'bg-white border-gray-300'
                    )}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Department</label>
                <div className="relative">
                  <Stethoscope className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 opacity-50" />
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({...formData, department: e.target.value})}
                    className={clsx(
                      'w-full pl-10 pr-4 py-2 rounded-lg border transition-colors duration-300',
                      theme === 'dark' 
                        ? 'bg-gray-700 border-gray-600 text-white' 
                        : 'bg-white border-gray-300'
                    )}
                    required
                  >
                    <option value="">Select Department</option>
                    {departments.map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Symptoms / Reason</label>
                <textarea
                  value={formData.symptoms}
                  onChange={(e) => setFormData({...formData, symptoms: e.target.value})}
                  className={clsx(
                    'w-full px-4 py-2 rounded-lg border transition-colors duration-300',
                    theme === 'dark' 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300'
                  )}
                  rows={3}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Date of Visit</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 opacity-50" />
                  <input
                    type="date"
                    value={formData.dateOfVisit}
                    onChange={(e) => setFormData({...formData, dateOfVisit: e.target.value})}
                    className={clsx(
                      'w-full pl-10 pr-4 py-2 rounded-lg border transition-colors duration-300',
                      theme === 'dark' 
                        ? 'bg-gray-700 border-gray-600 text-white' 
                        : 'bg-white border-gray-300'
                    )}
                    required
                  />
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-2 rounded-lg font-medium transition-all duration-300 hover:from-blue-600 hover:to-indigo-700"
                >
                  Add Patient
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className={clsx(
                    'flex-1 py-2 rounded-lg font-medium transition-colors duration-300',
                    theme === 'dark' 
                      ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  )}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}