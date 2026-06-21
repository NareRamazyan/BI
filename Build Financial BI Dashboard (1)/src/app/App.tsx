import { useState, useEffect } from 'react'; 
import { apiService } from './services/api'; 
import { LandingPage } from './components/landing/LandingPage';
import { LoginForm } from './components/auth/LoginForm';
import { RegisterForm } from './components/auth/RegisterForm';
import { OTPVerification } from './components/auth/OTPVerification';
import { DashboardLayout } from './components/dashboard/DashboardLayout';
import { ModernDashboard } from './components/dashboard/ModernDashboard';
import { AIChat } from './components/chat/AIChat';
import { HistoryManager } from './components/history/HistoryManager';
import { Profile } from './components/profile/Profile';

// Սահմանում ենք տիպը, որպեսզի TypeScript-ը չբողոքի
interface Transaction {
  id: number;
  transaction_date: string;
  category: string;
  amount: string | number;
  type: 'revenue' | 'expense' | 'income';
}

type AuthScreen = 'landing' | 'login' | 'register' | 'otp';
type AppPage = 'dashboard' | 'history' | 'chat' | 'profile';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true); 
  const [authScreen, setAuthScreen] = useState<AuthScreen>('landing');
  const [otpEmail, setOtpEmail] = useState('');
  const [currentPage, setCurrentPage] = useState<AppPage>('dashboard');

  // --- ԱՎԵԼԱՑՎԱԾ Է ՍԱ ---
  // Այստեղ կպահվեն History-ից ընտրված ֆայլի տրանզակցիաները
  const [selectedFileData, setSelectedFileData] = useState<Transaction[]>([]);

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const response = await apiService.getProfile();
          if (response.success) {
            setIsAuthenticated(true);
          } else {
            localStorage.removeItem('token');
          }
        } catch (error) {
          console.error("Auth initialization failed:", error);
        }
      }
      setIsLoading(false); 
    };

    initAuth();
  }, []);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleRegisterSuccess = (email: string) => {
    setOtpEmail(email);
    setAuthScreen('otp');
  };

  const handleOTPSuccess = () => {
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('token'); 
    setIsAuthenticated(false);
    setAuthScreen('landing');
    setCurrentPage('dashboard');
    setSelectedFileData([]); // Մաքրում ենք տվյալները logout-ի ժամանակ
  };

  // --- ԱՎԵԼԱՑՎԱԾ Է ՍԱ ---
  // Ֆունկցիա, որը կկանչվի HistoryManager-ի ներսից
  const handleViewFileDetails = (data: Transaction[]) => {
    setSelectedFileData(data); // Պահում ենք տվյալները
    setCurrentPage('dashboard'); // Տեղափոխում ենք Dashboard էջ
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2D3E50]"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    if (authScreen === 'landing') {
      return (
        <LandingPage
          onNavigateToLogin={() => setAuthScreen('login')}
          onNavigateToRegister={() => setAuthScreen('register')}
        />
      );
    }

    if (authScreen === 'login') {
      return (
        <LoginForm
          onSwitchToRegister={() => setAuthScreen('register')}
          onLoginSuccess={handleLoginSuccess}
          onBackToLanding={() => setAuthScreen('landing')}
        />
      );
    }

    if (authScreen === 'register') {
      return (
        <RegisterForm
          onSwitchToLogin={() => setAuthScreen('login')}
          onRegisterSuccess={handleRegisterSuccess}
          onBackToLanding={() => setAuthScreen('landing')}
        />
      );
    }

    if (authScreen === 'otp') {
      return (
        <OTPVerification
          email={otpEmail}
          onVerifySuccess={handleOTPSuccess}
          onBack={() => setAuthScreen('register')}
        />
      );
    }
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <ModernDashboard transactions={selectedFileData} />;
      case 'history':
        return <HistoryManager onFileSelect={handleViewFileDetails} />;
      case 'chat':
        return <AIChat />;
      case 'profile':
        return <Profile />;
      default:
        return <ModernDashboard transactions={selectedFileData} />;
    }
  };

  return (
    <DashboardLayout
      currentPage={currentPage}
      onNavigate={(page) => setCurrentPage(page as AppPage)}
      onLogout={handleLogout}
    >
      {renderPage()}
    </DashboardLayout>
  );
}