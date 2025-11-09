
import { Link, useLocation } from 'react-router-dom';
import { useHCMStore } from '../store/useHCMStore';

const Sidebar = () => {
  const { role } = useHCMStore();
  const location = useLocation();

  // Navigation items based on user role - consistent with Navbar
  const navItems = [
    { name: 'Dashboard', path: '/' },
    ...(role === 'hr' ? [
      { name: 'Karyawan', path: '/karyawan' },
      { name: 'Persetujuan Cuti', path: '/persetujuan-cuti' },
    ] : []),
    ...(role === 'karyawan' ? [
      { name: 'Ajukan Cuti', path: '/cuti/ajukan' },
      { name: 'Riwayat Cuti', path: '/cuti/riwayat' },
    ] : []),
  ];

  return (
    <aside className="w-64 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 h-screen fixed left-0 top-16 overflow-y-auto z-30 shadow-2xl" aria-label="Main navigation">
      <div className="p-5">
        <div className="flex items-center mb-8">
          <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-hcm-primary to-hcm-secondary flex items-center justify-center text-white font-bold shadow-lg">
            HCM
          </div>
          <div className="ml-3">
            <h2 className="text-lg font-bold text-white">Human Capital</h2>
            <p className="text-xs text-gray-400">Management System</p>
          </div>
        </div>
        <nav aria-label="Main menu">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center p-3 text-base font-medium rounded-lg transition-all duration-300 ${
                    location.pathname === item.path
                      ? 'bg-gradient-to-r from-hcm-primary/20 to-hcm-secondary/20 text-white shadow-inner'
                      : 'text-gray-300 hover:text-white hover:bg-gray-700/50'
                  }`}
                  aria-current={location.pathname === item.path ? 'page' : undefined}
                >
                  <span className="ml-3">{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;