import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import Attendance from './pages/Attendance';
import Payroll from './pages/Payroll';
import Recruitment from './pages/Recruitment';
import Performance from './pages/Performance';
import Onboarding from './pages/Onboarding';
import Training from './pages/Training';
import Leaves from './pages/Leaves';
import Complaints from './pages/Complaints';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import AIAssistant from './components/AIAssistant';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isAIOpen, setIsAIOpen] = useState(false);

  const handleLogin = (role: string) => {
    setUserRole(role);
    setIsAuthenticated(true);
    if (role === 'Employee') {
      setActiveTab('profile');
    } else {
      setActiveTab('dashboard');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole('');
  };

  // Simple routing logic
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'employees':
        return <Employees />;
      case 'attendance':
        return <Attendance />;
      case 'payroll':
        return <Payroll />;
      case 'leaves':
        return <Leaves />;
      case 'recruitment':
        return <Recruitment />;
      case 'performance':
        return <Performance />;
      case 'training':
        return <Training />;
      case 'onboarding':
        return <Onboarding />;
      case 'complaints':
        return <Complaints />;
      case 'reports':
        return <Reports />;
      case 'settings':
        return <Settings />;
      case 'profile':
        return <Profile />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-slate-400">
            <h2 className="text-xl font-bold italic">هذا القسم قيد التطوير...</h2>
            <p className="mt-2">كن صبوراً، نحن نبني لك أفضل نظام HR في العالم!</p>
          </div>
        );
    }
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex overflow-hidden font-sans">
      {/* AI Assistant Sidebar */}
      <AIAssistant isOpen={isAIOpen} onClose={() => setIsAIOpen(false)} />
      
      {/* Sidebar - Fixed Right */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        userRole={userRole}
        onLogout={handleLogout}
      />
      
      {/* Main Content Area */}
      <main className="flex-1 mr-64 transition-all duration-300 h-screen flex flex-col overflow-hidden">
        {/* Header - Fixed Top */}
        <Header onToggleAI={() => setIsAIOpen(true)} />
        
        {/* Page Content */}
        <div className="mt-16 p-6 flex-1 overflow-y-auto bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </div>
      </main>

      {/* Floating AI Trigger (Bottom Left) */}
      <button 
        onClick={() => setIsAIOpen(!isAIOpen)}
        className="fixed bottom-6 left-6 w-14 h-14 bg-brand-secondary text-white rounded-2xl shadow-xl shadow-brand-secondary/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-50 group"
      >
        <Sparkles size={24} className="animate-pulse" />
      </button>
    </div>
  );
}
