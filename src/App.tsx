
import { Routes, Route, Navigate } from 'react-router-dom';
import { useHCMStore } from './store/useHCMStore';
import Login from './pages/LoginPage';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import KaryawanPage from './pages/KaryawanPage';
import PengajuanCutiPage from './pages/PengajuanCutiPage';
import RiwayatCutiPage from './pages/RiwayatCutiPage';
import PersetujuanCutiPage from './pages/PersetujuanCutiPage';

function App() {
  const { isAuthenticated, role, user } = useHCMStore();

  return (
    <div className="App min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200">
      <Routes>
        <Route path="/login" element={<Login />} />
        {isAuthenticated ? (
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/karyawan" element={<KaryawanPage />} />
            <Route path="/cuti/ajukan" element={<PengajuanCutiPage />} />
            <Route path="/cuti/riwayat/:id" element={<RiwayatCutiPage />} />
            {/* Redirect from /cuti/riwayat to user's specific history */}
            <Route 
              path="/cuti/riwayat" 
              element={<Navigate to={`/cuti/riwayat/${user?.id || ''}`} />} 
            />
            <Route 
              path="/persetujuan-cuti" 
              element={role === 'hr' ? <PersetujuanCutiPage /> : <Navigate to="/" />} 
            />
          </Route>
        ) : (
          <Route path="*" element={<Login />} />
        )}
      </Routes>
    </div>
  );
}

export default App;