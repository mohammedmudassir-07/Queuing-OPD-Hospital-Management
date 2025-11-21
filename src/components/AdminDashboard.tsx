import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StatsCard } from './StatsCard';
import { 
  Users, 
  Bed, 
  Clock, 
  TrendingUp, 
  BarChart3,
  PieChart,
  UserCheck,
  UserPlus,
  Building,
  Activity,
  CheckCircle,
  XCircle,
  AlertTriangle
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  LineElement,
  PointElement,
} from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';
import clsx from 'clsx';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  LineElement,
  PointElement
);

export function AdminDashboard() {
  const { stats, patients, beds, staff, admitPatient, dischargePatient, theme, viewMode } = useApp();
  const [activeTab, setActiveTab] = useState<'analytics' | 'admissions' | 'staff' | 'citywide'>('analytics');

  const admissionsByDeptData = {
    labels: Object.keys(stats.admissionsByDepartment),
    datasets: [{
      label: 'Patients by Department',
      data: Object.values(stats.admissionsByDepartment),
      backgroundColor: [
        'rgba(59, 130, 246, 0.8)',
        'rgba(16, 185, 129, 0.8)',
        'rgba(245, 158, 11, 0.8)',
        'rgba(239, 68, 68, 0.8)',
        'rgba(139, 92, 246, 0.8)',
        'rgba(236, 72, 153, 0.8)',
      ],
      borderColor: [
        'rgb(59, 130, 246)',
        'rgb(16, 185, 129)',
        'rgb(245, 158, 11)',
        'rgb(239, 68, 68)',
        'rgb(139, 92, 246)',
        'rgb(236, 72, 153)',
      ],
      borderWidth: 1
    }]
  };

  const opdVisitsData = {
    labels: Object.keys(stats.opdVisitsPerDay),
    datasets: [{
      label: 'OPD Visits',
      data: Object.values(stats.opdVisitsPerDay),
      borderColor: 'rgb(59, 130, 246)',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      tension: 0.4
    }]
  };

  const bedStatusData = {
    labels: ['Available', 'Occupied', 'Maintenance'],
    datasets: [{
      data: [
        beds.filter(b => b.status === 'available').length,
        beds.filter(b => b.status === 'occupied').length,
        beds.filter(b => b.status === 'maintenance').length,
      ],
      backgroundColor: [
        'rgba(16, 185, 129, 0.8)',
        'rgba(239, 68, 68, 0.8)',
        'rgba(245, 158, 11, 0.8)',
      ],
      borderColor: [
        'rgb(16, 185, 129)',
        'rgb(239, 68, 68)',
        'rgb(245, 158, 11)',
      ],
      borderWidth: 2
    }]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: theme === 'dark' ? '#e5e7eb' : '#374151'
        }
      },
    },
    scales: {
      x: {
        ticks: { color: theme === 'dark' ? '#e5e7eb' : '#374151' },
        grid: { color: theme === 'dark' ? '#374151' : '#e5e7eb' }
      },
      y: {
        ticks: { color: theme === 'dark' ? '#e5e7eb' : '#374151' },
        grid: { color: theme === 'dark' ? '#374151' : '#e5e7eb' }
      }
    }
  };

  const pieOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'right' as const,
        labels: {
          color: theme === 'dark' ? '#e5e7eb' : '#374151'
        }
      },
    },
  };

  const tabs = [
    { key: 'analytics', label: 'Analytics', icon: BarChart3 },
    { key: 'admissions', label: 'Admissions', icon: UserCheck },
    { key: 'staff', label: 'Staff', icon: Users },
    { key: 'citywide', label: 'City-Wide', icon: Building },
  ];

  return (
    <div className={clsx(
      'max-w-7xl mx-auto space-y-6',
      viewMode === 'mobile' ? 'px-2' : 'px-4'
    )}>
      {/* Stats Cards */}
      <div className={clsx(
        'grid gap-4',
        viewMode === 'mobile' ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-4'
      )}>
        <StatsCard
          title="Total Patients"
          value={stats.totalPatients}
          icon={Users}
          color="blue"
          subtitle="Active today"
        />
        <StatsCard
          title="Available Beds"
          value={stats.availableBeds}
          icon={Bed}
          color="green"
          subtitle="Ready for use"
        />
        <StatsCard
          title="Queue Length"
          value={stats.currentQueue}
          icon={Clock}
          color="yellow"
          subtitle="Waiting patients"
        />
        <StatsCard
          title="Staff Active"
          value={staff.filter(s => s.status === 'available').length}
          icon={Activity}
          color="purple"
          subtitle="On duty now"
        />
      </div>

      {/* Tabs */}
      <div className={clsx(
        'border-b transition-colors duration-300',
        theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
      )}>
        <nav className={clsx(
          'flex space-x-1',
          viewMode === 'mobile' ? 'overflow-x-auto' : ''
        )}>
          {tabs.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={clsx(
                'flex items-center space-x-2 px-4 py-3 border-b-2 font-medium text-sm transition-all duration-300',
                activeTab === key
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent hover:border-gray-300 dark:hover:border-gray-600',
                theme === 'dark' ? 'text-gray-300 hover:text-gray-100' : 'text-gray-500 hover:text-gray-700'
              )}
            >
              <Icon className="w-5 h-5" />
              <span className={viewMode === 'mobile' ? 'whitespace-nowrap' : ''}>{label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Hospital Analytics</h2>
          
          <div className={clsx(
            'grid gap-6',
            viewMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2'
          )}>
            <div className={clsx(
              'p-6 rounded-xl transition-colors duration-300',
              theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-lg'
            )}>
              <h3 className="text-lg font-semibold mb-4">Admissions by Department</h3>
              <Bar data={admissionsByDeptData} options={chartOptions} />
            </div>

            <div className={clsx(
              'p-6 rounded-xl transition-colors duration-300',
              theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-lg'
            )}>
              <h3 className="text-lg font-semibold mb-4">Bed Status Distribution</h3>
              <Pie data={bedStatusData} options={pieOptions} />
            </div>

            <div className={clsx(
              'p-6 rounded-xl transition-colors duration-300 lg:col-span-2',
              theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-lg'
            )}>
              <h3 className="text-lg font-semibold mb-4">Weekly OPD Visits Trend</h3>
              <Line data={opdVisitsData} options={chartOptions} />
            </div>
          </div>
        </div>
      )}

      {activeTab === 'admissions' && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Admission Management</h2>
          
          <div className={clsx(
            'grid gap-6',
            viewMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2'
          )}>
            {/* Patient List */}
            <div className={clsx(
              'p-6 rounded-xl transition-colors duration-300',
              theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-lg'
            )}>
              <h3 className="text-lg font-semibold mb-4">Patient Records</h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {patients.map((patient) => (
                  <div key={patient.id} className={clsx(
                    'p-4 rounded-lg border transition-colors duration-300',
                    theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
                  )}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{patient.name}</p>
                        <p className="text-sm opacity-70">{patient.department}</p>
                        <p className="text-xs opacity-60">{patient.symptoms}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {patient.admissionStatus === 'admitted' ? (
                          <button
                            onClick={() => dischargePatient(patient.id)}
                            className="px-3 py-1 bg-red-500 text-white rounded-lg text-xs hover:bg-red-600 transition-colors"
                          >
                            Discharge
                          </button>
                        ) : patient.admissionStatus !== 'discharged' ? (
                          <button
                            onClick={() => {
                              const availableBed = beds.find(b => b.status === 'available');
                              if (availableBed) {
                                admitPatient(patient.id, availableBed.id);
                              }
                            }}
                            className="px-3 py-1 bg-green-500 text-white rounded-lg text-xs hover:bg-green-600 transition-colors"
                          >
                            Admit
                          </button>
                        ) : null}
                        <span className={clsx(
                          'px-2 py-1 rounded-full text-xs',
                          patient.admissionStatus === 'admitted' 
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                            : patient.admissionStatus === 'discharged'
                            ? 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
                            : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                        )}>
                          {patient.admissionStatus || 'Pending'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bed Management */}
            <div className={clsx(
              'p-6 rounded-xl transition-colors duration-300',
              theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-lg'
            )}>
              <h3 className="text-lg font-semibold mb-4">Bed Management</h3>
              <div className="space-y-4">
                {['general', 'icu', 'emergency'].map((type) => (
                  <div key={type}>
                    <h4 className="font-medium mb-2 capitalize">{type} Ward</h4>
                    <div className="grid grid-cols-5 gap-2">
                      {beds.filter(b => b.type === type).slice(0, 10).map((bed) => (
                        <div
                          key={bed.id}
                          className={clsx(
                            'w-12 h-12 rounded flex items-center justify-center text-xs font-medium',
                            bed.status === 'available' 
                              ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                              : bed.status === 'occupied'
                              ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                              : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                          )}
                          title={`${bed.number} - ${bed.status}`}
                        >
                          {bed.number}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'staff' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Staff Management</h2>
            <button className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:from-blue-600 hover:to-indigo-700 flex items-center space-x-2">
              <UserPlus className="w-5 h-5" />
              <span>Add Staff</span>
            </button>
          </div>
          
          <div className={clsx(
            'grid gap-4',
            viewMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          )}>
            {staff.map((member) => (
              <div key={member.id} className={clsx(
                'p-6 rounded-xl transition-colors duration-300',
                theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-lg'
              )}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">{member.name}</h3>
                  <span className={clsx(
                    'px-2 py-1 rounded-full text-xs font-medium',
                    member.status === 'available' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                      : member.status === 'busy'
                      ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                      : 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
                  )}>
                    {member.status}
                  </span>
                </div>
                <p className="text-sm opacity-70 mb-1">{member.role}</p>
                <p className="text-sm opacity-60">{member.department}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'citywide' && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">City-Wide Hospital Network</h2>
          
          <div className={clsx(
            'grid gap-6',
            viewMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          )}>
            {[
              { name: 'City General Hospital', beds: 45, queue: 12, status: 'normal' },
              { name: 'Metro Medical Center', beds: 23, queue: 8, status: 'busy' },
              { name: 'Central Care Hospital', beds: 67, queue: 15, status: 'critical' },
              { name: 'Northside Clinic', beds: 34, queue: 6, status: 'normal' },
              { name: 'Emergency Medical Hub', beds: 18, queue: 22, status: 'critical' },
              { name: 'Pediatric Specialty Center', beds: 29, queue: 4, status: 'normal' },
            ].map((hospital, index) => (
              <div key={index} className={clsx(
                'p-6 rounded-xl transition-colors duration-300',
                theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-lg'
              )}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">{hospital.name}</h3>
                  <span className={clsx(
                    'px-2 py-1 rounded-full text-xs font-medium',
                    hospital.status === 'normal' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                      : hospital.status === 'busy'
                      ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                      : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                  )}>
                    {hospital.status}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-500">{hospital.beds}</p>
                    <p className="text-xs opacity-70">Available Beds</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-500">{hospital.queue}</p>
                    <p className="text-xs opacity-70">Queue Length</p>
                  </div>
                </div>
                
                <button className="w-full mt-4 py-2 text-sm text-blue-500 hover:text-blue-600 transition-colors">
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}