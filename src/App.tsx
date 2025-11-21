import { AppProvider, useApp } from './context/AppContext';
import { LandingPage } from './components/LandingPage';
import { Layout } from './components/Layout';
import { Login } from './components/Login';
import { PatientDashboard } from './components/PatientDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { ToastContainer } from './components/Toast';

function AppContent() {
  const { user, showLogin, setShowLogin, toasts, removeToast } = useApp();

  if (!showLogin && !user) {
    return (
      <>
        <LandingPage onLoginClick={() => setShowLogin(true)} />
        <ToastContainer toasts={toasts} onClose={removeToast} />
      </>
    );
  }

  if (!user) {
    return (
      <>
        <Login />
        <ToastContainer toasts={toasts} onClose={removeToast} />
      </>
    );
  }

  return (
    <>
      <Layout>
        {user.role === 'admin' ? <AdminDashboard /> : <PatientDashboard />}
      </Layout>
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;