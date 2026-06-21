import { ReactNode, useState } from 'react';
import { LayoutDashboard, FileText, MessageSquare, User, LogOut, Menu, X } from 'lucide-react';

interface DashboardLayoutProps {
  children: ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  // Ավելացնում ենք օգտատիրոջ տվյալները ստանալու հնարավորություն
  userData?: {
    name: string;
    email: string;
  };
}

export function DashboardLayout({ 
  children, 
  currentPage, 
  onNavigate, 
  onLogout,
  userData = { name: '', email: '' } // Default արժեքներ
}: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Վահանակ', icon: LayoutDashboard },
    { id: 'history', label: 'Պատմություն', icon: FileText },
    { id: 'chat', label: 'AI օգնական', icon: MessageSquare },
    { id: 'profile', label: 'Պրոֆիլ', icon: User },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
     
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Տեսքը պահպանված է 100% */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 z-50 transform transition-transform duration-300 shadow-lg ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center shadow-md" style={{ backgroundColor: '#2D3E50' }}>
                  <LayoutDashboard className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-bold" style={{ color: '#2D3E50' }}>BI System</h1>
                  <p className="text-gray-500 text-xs" style={{ color: '#baba88' }}></p>
                </div>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium ${
                    isActive
                      ? 'shadow-sm text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                  style={isActive ? { backgroundColor: '#2D3E50' } : {}}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Logout Button */}
          <div className="p-4 border-t border-gray-200">
            <button
              onClick={() => setShowLogoutConfirm(true)}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-red-50 hover:text-red-600 transition-all font-medium"
            >
              <LogOut className="w-5 h-5" />
              <span>Դուրս գալ</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="lg:ml-64">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-sm">
          <div className="px-4 lg:px-8 py-4 flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-gray-600 hover:text-gray-900"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex-1 lg:flex-none">
              <h2 className="text-xl font-bold capitalize" style={{ color: '#2D3E50' }}>
                {currentPage === 'dashboard'
                  ? 'Վահանակ'
                  : currentPage === 'history'
                    ? 'Պատմություն'
                    : currentPage === 'chat'
                      ? 'AI օգնական'
                      : currentPage === 'profile'
                        ? 'Պրոֆիլ'
                        : currentPage}
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold" style={{ color: '#2D3E50' }}>{userData.name}</p>
                <p className="text-gray-500 text-xs">{userData.email}</p>
              </div>
              <div className="w-10 h-10 rounded-full flex items-center justify-center shadow-md" style={{ backgroundColor: '#2D3E50' }}>
                <User className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content Slot */}
        <main className="p-4 lg:p-8">
          {children}
        </main>
      </div>

      {/* Logout Confirmation Modal - Տեսքը պահպանված է 100% */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-gray-200 rounded-xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <LogOut className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold" style={{ color: '#2D3E50' }}>Հաստատեք выход</h3>
                <p className="text-gray-600 text-sm">Համոզվա՞ծ եք, որ ցանկանում եք դուրս գալ:</p>
              </div>
            </div>
            <p className="text-gray-600 mb-6">
              Դուք պետք է կրկին մտնեք համակարգ ձեր վահանակը բացելու համար:
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 bg-gray-100 hover:bg-gray-200 px-4 py-3 rounded-lg transition-colors font-medium"
                style={{ color: '#2D3E50' }}
              >
                Չեղարկել
              </button>
              <button
                onClick={() => {
                  setShowLogoutConfirm(false);
                  onLogout();
                }}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-3 rounded-lg transition-colors font-medium"
              >
                Դուրս գալ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}