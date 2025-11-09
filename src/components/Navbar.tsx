import { Link, useLocation } from 'react-router-dom';
import { useHCMStore } from '../store/useHCMStore';

interface NavbarProps {
  onMenuClick: () => void;
}

const Navbar = ({ onMenuClick }: NavbarProps) => {
  const { user, role, logout } = useHCMStore();
  const location = useLocation();

  // Navigation items based on user role
  const navItems = [
    { name: 'Dashboard', path: '/' },
    ...(role === 'hr' ? [
      { name: 'Karyawan', path: '/karyawan' },
      { name: 'Persetujuan Cuti', path: '/persetujuan-cuti' },
    ] : []),
    ...(role === 'karyawan' ? [
      { name: 'Ajukan Cuti', path: '/cuti/ajukan' },
      { name: 'Riwayat Cuti', path: '/cuti/riwayat' }, // Redirect to specific user history
    ] : []),
  ];

  // Function to get role badge color
  const getRoleBadgeColor = () => {
    return role === 'hr' 
      ? 'bg-gradient-to-r from-hcm-purple to-hcm-indigo' 
      : 'bg-gradient-to-r from-hcm-primary to-hcm-secondary';
  };

  return (
    <nav className="bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-200/50 sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            {/* Mobile menu button - modern hamburger icon */}
            <button
              onClick={onMenuClick}
              className="lg:hidden mr-3 inline-flex items-center justify-center p-2 rounded-lg text-gray-700 hover:text-hcm-primary hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-hcm-primary transition-all duration-200 group"
              aria-label="Open main menu"
            >
              <span className="sr-only">Open main menu</span>
              <div className="relative w-6 h-6">
                <div className="absolute w-full h-0.5 bg-gray-700 top-1/2 transform -translate-y-1/2 group-hover:bg-hcm-primary transition-all duration-300 rounded-full"></div>
                <div className="absolute w-full h-0.5 bg-gray-700 top-1/2 transform -translate-y-1/2 group-hover:bg-hcm-primary transition-all duration-300 rounded-full"
                  style={{transform: 'translateY(6px)'}}></div>
                <div className="absolute w-full h-0.5 bg-gray-700 top-1/2 transform -translate-y-1/2 group-hover:bg-hcm-primary transition-all duration-300 rounded-full"
                  style={{transform: 'translateY(-6px)'}}></div>
              </div>
            </button>

            {/* Logo and brand */}
            <div className="flex items-center">
              <div className="flex items-center">
                <div className="h-11 w-11 rounded-2xl bg-gradient-to-r from-hcm-primary to-hcm-secondary flex items-center justify-center text-white font-bold shadow-lg ring-1 ring-gray-200/50">
                  <span className="text-lg">HCM</span>
                </div>
                <div className="ml-3">
                  <h1 className="text-xl font-bold text-gray-900 tracking-tight">Sistem HCM</h1>
                  <p className="text-xs text-gray-500 -mt-0.5 font-medium">Human Capital Management</p>
                </div>
              </div>
            </div>
            
            {/* Desktop navigation */}
            <div className="hidden lg:ml-10 lg:flex lg:space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`inline-flex items-center px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 transform hover:-translate-y-0.5 ${
                    location.pathname === item.path
                      ? 'bg-gradient-to-r from-hcm-primary to-hcm-secondary text-white shadow-lg'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                  }`}
                >
                  <span className="relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-white after:opacity-0 after:transition-all after:duration-300 after:translate-y-0.5 hover:after:opacity-100 hover:after:translate-y-0">
                    {item.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
          
          {/* Right side - User info and actions */}
          <div className="flex items-center space-x-4">
            {/* User notifications or status indicator - could be extended later */}
            <div className="hidden md:flex items-center space-x-3">
              <div className="relative">
                <button className="p-2 text-gray-600 hover:text-hcm-primary hover:bg-gray-100 rounded-full transition-all duration-200 group">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                  <span className="absolute top-1 right-1 h-2 w-2 bg-hcm-danger rounded-full ring-2 ring-white"></span>
                </button>
              </div>
            </div>
            
            {/* User profile */}
            <div className="flex items-center space-x-3">
              <div className="hidden md:flex flex-col items-end">
                <span className="text-sm font-semibold text-gray-800">
                  {user?.nama}
                </span>
                <div className="flex items-center mt-0.5">
                  <span className="text-xs font-medium text-gray-500 mr-2">
                    {role === 'hr' ? 'HR/Admin' : 'Karyawan'}
                  </span>
                  <div className={`h-2 w-2 rounded-full ${getRoleBadgeColor()} shadow-sm`}></div>
                </div>
              </div>
              
              {/* User avatar with modern styling */}
              <div className="relative">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-hcm-primary to-hcm-secondary flex items-center justify-center text-white font-semibold shadow-lg ring-2 ring-white border-2 border-white/50 transition-transform duration-300 hover:scale-105">
                  {user?.nama?.charAt(0).toUpperCase() || 'G'}
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 block h-4 w-4 rounded-full ring-2 ring-white bg-green-500 border-2 border-white"></span>
              </div>
              
              {/* Logout button with improved styling */}
              <button
                onClick={logout}
                className="hidden sm:inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-red-500 to-red-600 rounded-xl hover:from-red-600 hover:to-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="-ml-1 mr-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Keluar
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;