import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sun, 
  Moon, 
  Smartphone, 
  Monitor, 
  Heart, 
  Shield, 
  Users, 
  Clock,
  Phone,
  Mail,
  MapPin,
  Star,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import clsx from 'clsx';

interface LandingPageProps {
  onLoginClick: () => void;
}

export function LandingPage({ onLoginClick }: LandingPageProps) {
  const { theme, viewMode, toggleTheme, toggleViewMode } = useApp();
  const [activeSection, setActiveSection] = React.useState('home');

  const navigationItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const services = [
    {
      icon: Heart,
      title: 'Emergency Care',
      description: '24/7 emergency medical services with state-of-the-art equipment and experienced staff.'
    },
    {
      icon: Users,
      title: 'OPD Services',
      description: 'Comprehensive outpatient department with specialized doctors across multiple departments.'
    },
    {
      icon: Shield,
      title: 'Advanced Treatment',
      description: 'Modern medical technology and treatment methods for the best patient outcomes.'
    },
    {
      icon: Clock,
      title: 'Quick Service',
      description: 'Efficient queue management system to minimize waiting times and improve patient experience.'
    }
  ];

  const stats = [
    { number: '10,000+', label: 'Patients Served' },
    { number: '50+', label: 'Expert Doctors' },
    { number: '200+', label: 'Hospital Beds' },
    { number: '24/7', label: 'Emergency Care' }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Patient',
      content: 'Excellent service and caring staff. The digital queue system made my visit so much easier.',
      rating: 5
    },
    {
      name: 'Dr. Michael Chen',
      role: 'Cardiologist',
      content: 'The hospital management system is incredibly efficient and helps us provide better patient care.',
      rating: 5
    }
  ];

  return (
    <div className={clsx(
      'min-h-screen transition-colors duration-300',
      theme === 'dark' 
        ? 'bg-gray-900 text-white' 
        : 'bg-gradient-to-br from-blue-50 via-white to-indigo-50 text-gray-900',
      viewMode === 'mobile' ? 'max-w-sm mx-auto' : 'w-full'
    )}>
      {/* Header */}
      <header className={clsx(
        'sticky top-0 z-50 backdrop-blur-sm border-b transition-colors duration-300',
        theme === 'dark' 
          ? 'bg-gray-900/90 border-gray-700' 
          : 'bg-white/90 border-gray-200'
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className={clsx(
                'w-10 h-10 rounded-xl flex items-center justify-center',
                theme === 'dark' ? 'bg-blue-600' : 'bg-gradient-to-r from-blue-500 to-indigo-600'
              )}>
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Smart Hospital</h1>
                <p className="text-xs opacity-70">Healthcare Management System</p>
              </div>
            </div>
            
            {/* Navigation */}
            <nav className={clsx(
              'hidden md:flex items-center space-x-8',
              viewMode === 'mobile' ? 'hidden' : 'flex'
            )}>
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={clsx(
                    'px-3 py-2 rounded-lg font-medium transition-colors duration-300',
                    activeSection === item.id
                      ? 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/20'
                      : 'hover:text-blue-600 dark:hover:text-blue-400'
                  )}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={onLoginClick}
                className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-2 rounded-lg font-medium transition-all duration-300 hover:from-blue-600 hover:to-indigo-700 transform hover:scale-105 shadow-lg"
              >
                Login
              </button>
            </nav>

            {/* Controls */}
            <div className="flex items-center space-x-2">
              <button
                onClick={toggleTheme}
                className={clsx(
                  'p-2 rounded-lg transition-colors',
                  theme === 'dark' 
                    ? 'hover:bg-gray-800 text-yellow-400' 
                    : 'hover:bg-gray-100 text-gray-600'
                )}
                title="Toggle theme"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              
              <button
                onClick={toggleViewMode}
                className={clsx(
                  'p-2 rounded-lg transition-colors',
                  theme === 'dark' 
                    ? 'hover:bg-gray-800 text-blue-400' 
                    : 'hover:bg-gray-100 text-gray-600'
                )}
                title="Toggle view mode"
              >
                {viewMode === 'mobile' ? <Monitor className="w-5 h-5" /> : <Smartphone className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={clsx(
          'md:hidden border-t px-4 py-3',
          theme === 'dark' ? 'border-gray-700' : 'border-gray-200',
          viewMode === 'mobile' ? 'block' : 'hidden'
        )}>
          <div className="flex items-center justify-between">
            <div className="flex space-x-4">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={clsx(
                    'px-3 py-1 rounded text-sm font-medium transition-colors duration-300',
                    activeSection === item.id
                      ? 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/20'
                      : 'hover:text-blue-600 dark:hover:text-blue-400'
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button
              onClick={onLoginClick}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-1 rounded text-sm font-medium"
            >
              Login
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className={clsx(
        'transition-all duration-300',
        viewMode === 'mobile' ? 'p-4' : 'p-6'
      )}>
        {/* Home Section */}
        {activeSection === 'home' && (
          <div className="space-y-16">
            {/* Hero Section */}
            <section className="text-center py-16">
              <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Smart Hospital Management System
                </h1>
                <p className={clsx(
                  'text-xl mb-8 max-w-2xl mx-auto',
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                )}>
                  Experience the future of healthcare with our intelligent OPD queue management, 
                  real-time bed availability, and seamless patient admission system.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={onLoginClick}
                    className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:from-blue-600 hover:to-indigo-700 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <button className={clsx(
                    'px-8 py-4 rounded-xl font-semibold transition-all duration-300 border-2',
                    theme === 'dark' 
                      ? 'border-gray-600 text-gray-300 hover:bg-gray-800' 
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  )}>
                    Learn More
                  </button>
                </div>
              </div>
            </section>

            {/* Stats Section */}
            <section className={clsx(
              'py-16 rounded-2xl',
              theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/50'
            )}>
              <div className="max-w-6xl mx-auto px-6">
                <div className={clsx(
                  'grid gap-8',
                  viewMode === 'mobile' ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-4'
                )}>
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <p className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                        {stat.number}
                      </p>
                      <p className={clsx(
                        'text-sm font-medium',
                        theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                      )}>
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Services Section */}
            <section className="py-16">
              <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
                  <p className={clsx(
                    'text-lg max-w-2xl mx-auto',
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  )}>
                    Comprehensive healthcare services with modern technology and compassionate care.
                  </p>
                </div>
                
                <div className={clsx(
                  'grid gap-8',
                  viewMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
                )}>
                  {services.map((service, index) => (
                    <div key={index} className={clsx(
                      'p-6 rounded-xl transition-all duration-300 hover:scale-105 cursor-pointer',
                      theme === 'dark' 
                        ? 'bg-gray-800 hover:bg-gray-750 border border-gray-700' 
                        : 'bg-white hover:bg-gray-50 shadow-lg border border-gray-100'
                    )}>
                      <div className={clsx(
                        'w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-gradient-to-r',
                        theme === 'dark' ? 'from-blue-600 to-blue-700' : 'from-blue-500 to-blue-600'
                      )}>
                        <service.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                      <p className={clsx(
                        'text-sm',
                        theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                      )}>
                        {service.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Testimonials Section */}
            <section className={clsx(
              'py-16 rounded-2xl',
              theme === 'dark' ? 'bg-gray-800/50' : 'bg-blue-50/50'
            )}>
              <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">What People Say</h2>
                  <p className={clsx(
                    'text-lg max-w-2xl mx-auto',
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  )}>
                    Hear from our patients and healthcare professionals about their experience.
                  </p>
                </div>
                
                <div className={clsx(
                  'grid gap-8',
                  viewMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
                )}>
                  {testimonials.map((testimonial, index) => (
                    <div key={index} className={clsx(
                      'p-6 rounded-xl',
                      theme === 'dark' 
                        ? 'bg-gray-800 border border-gray-700' 
                        : 'bg-white shadow-lg border border-gray-100'
                    )}>
                      <div className="flex items-center mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <p className={clsx(
                        'mb-4 italic',
                        theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                      )}>
                        "{testimonial.content}"
                      </p>
                      <div>
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className={clsx(
                          'text-sm',
                          theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                        )}>
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* About Section */}
        {activeSection === 'about' && (
          <div className="max-w-4xl mx-auto py-16">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-6">About Smart Hospital</h1>
              <p className={clsx(
                'text-xl',
                theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
              )}>
                Leading the future of healthcare with innovative technology and compassionate care.
              </p>
            </div>

            <div className="space-y-12">
              <div className={clsx(
                'p-8 rounded-xl',
                theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-lg'
              )}>
                <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
                <p className={clsx(
                  'text-lg leading-relaxed',
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                )}>
                  To revolutionize healthcare delivery through intelligent technology solutions that enhance 
                  patient experience, streamline hospital operations, and improve medical outcomes. We believe 
                  in making healthcare accessible, efficient, and patient-centered.
                </p>
              </div>

              <div className={clsx(
                'p-8 rounded-xl',
                theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-lg'
              )}>
                <h2 className="text-2xl font-bold mb-6">Why Choose Us?</h2>
                <div className="grid gap-4 md:grid-cols-2">
                  {[
                    'Advanced digital queue management system',
                    'Real-time bed availability tracking',
                    'Seamless patient admission process',
                    'City-wide hospital network integration',
                    '24/7 emergency care services',
                    'Expert medical professionals',
                    'State-of-the-art medical equipment',
                    'Patient-centered care approach'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={clsx(
                'p-8 rounded-xl',
                theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-lg'
              )}>
                <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
                <p className={clsx(
                  'text-lg leading-relaxed',
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                )}>
                  To become the leading healthcare technology platform that connects hospitals, patients, 
                  and healthcare providers in a seamless ecosystem. We envision a future where healthcare 
                  is predictive, preventive, and personalized for every individual.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Contact Section */}
        {activeSection === 'contact' && (
          <div className="max-w-4xl mx-auto py-16">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-6">Contact Us</h1>
              <p className={clsx(
                'text-xl',
                theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
              )}>
                Get in touch with us for any inquiries or support.
              </p>
            </div>

            <div className={clsx(
              'grid gap-8',
              viewMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
            )}>
              {/* Contact Information */}
              <div className={clsx(
                'p-8 rounded-xl',
                theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-lg'
              )}>
                <h2 className="text-2xl font-bold mb-6">Get In Touch</h2>
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className={clsx(
                      'w-12 h-12 rounded-lg flex items-center justify-center',
                      theme === 'dark' ? 'bg-blue-600' : 'bg-blue-500'
                    )}>
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">Phone</p>
                      <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>
                        +1 (555) 123-4567
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className={clsx(
                      'w-12 h-12 rounded-lg flex items-center justify-center',
                      theme === 'dark' ? 'bg-green-600' : 'bg-green-500'
                    )}>
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>
                        info@smarthospital.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className={clsx(
                      'w-12 h-12 rounded-lg flex items-center justify-center',
                      theme === 'dark' ? 'bg-purple-600' : 'bg-purple-500'
                    )}>
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">Address</p>
                      <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>
                        123 Healthcare Ave, Medical District<br />
                        City, State 12345
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className={clsx(
                'p-8 rounded-xl',
                theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-lg'
              )}>
                <h2 className="text-2xl font-bold mb-6">Send Message</h2>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name</label>
                    <input
                      type="text"
                      className={clsx(
                        'w-full px-4 py-3 rounded-lg border transition-colors duration-300',
                        theme === 'dark' 
                          ? 'bg-gray-700 border-gray-600 text-white' 
                          : 'bg-white border-gray-300'
                      )}
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      className={clsx(
                        'w-full px-4 py-3 rounded-lg border transition-colors duration-300',
                        theme === 'dark' 
                          ? 'bg-gray-700 border-gray-600 text-white' 
                          : 'bg-white border-gray-300'
                      )}
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Subject</label>
                    <input
                      type="text"
                      className={clsx(
                        'w-full px-4 py-3 rounded-lg border transition-colors duration-300',
                        theme === 'dark' 
                          ? 'bg-gray-700 border-gray-600 text-white' 
                          : 'bg-white border-gray-300'
                      )}
                      placeholder="Message subject"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Message</label>
                    <textarea
                      rows={4}
                      className={clsx(
                        'w-full px-4 py-3 rounded-lg border transition-colors duration-300',
                        theme === 'dark' 
                          ? 'bg-gray-700 border-gray-600 text-white' 
                          : 'bg-white border-gray-300'
                      )}
                      placeholder="Your message..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 rounded-lg font-medium transition-all duration-300 hover:from-blue-600 hover:to-indigo-700 transform hover:scale-105 shadow-lg"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}