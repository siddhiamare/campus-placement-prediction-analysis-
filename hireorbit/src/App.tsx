import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { JobPortal } from './pages/JobPortal/JobPortal';
import { PrepHub } from './pages/Preparation/PrepHub';
import { CompanyList } from './pages/Companies/CompanyList';
import { DSASheet } from './pages/DSASheet/DSASheet';
import { CheckCircle2, Info, AlertTriangle } from 'lucide-react';

const ToastNotification: React.FC = () => {
  const { toast } = useApp();
  if (!toast) return null;

  return (
    <div className="toast-container">
      <div className={`toast ${toast.type}`}>
        {toast.type === 'success' && <CheckCircle2 size={18} color="#10b981" />}
        {toast.type === 'info' && <Info size={18} color="#3b82f6" />}
        {toast.type === 'error' && <AlertTriangle size={18} color="#ef4444" />}
        <span>{toast.message}</span>
      </div>
    </div>
  );
};

const AppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('home');

  return (
    <div className="app-container">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="main-content">
        {activeTab === 'home' && <Home setActiveTab={setActiveTab} />}
        {activeTab === 'jobs' && <JobPortal />}
        {activeTab === 'prep' && <PrepHub />}
        {activeTab === 'companies' && <CompanyList />}
        {activeTab === 'dsa' && <DSASheet />}
      </main>

      <Footer setActiveTab={setActiveTab} />
      <ToastNotification />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
