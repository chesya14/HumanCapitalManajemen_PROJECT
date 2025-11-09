import { useHCMStore } from '../store/useHCMStore';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const {
    role,
    user,
    employees,
    leaveRequests: allLeaveRequests
  } = useHCMStore();

  // Get pending leave requests for HR
  const pendingLeaveRequests = allLeaveRequests.filter(req => req.status === 'menunggu');

  // Get user's leave requests if they are an employee
  const userLeaveRequests = user
    ? allLeaveRequests.filter(req => req.employeeId === user.id)
    : [];

  // Calculate statistics
  const totalEmployees = employees.length;
  const totalLeaveRequests = allLeaveRequests.length;
  const approvedLeaves = allLeaveRequests.filter(req => req.status === 'disetujui').length;
  const pendingLeaves = allLeaveRequests.filter(req => req.status === 'menunggu').length;

  // Get recent leave requests (last 5)
  const recentLeaves = allLeaveRequests
    .sort((a, b) => new Date(b.tanggalMulai).getTime() - new Date(a.tanggalMulai).getTime())
    .slice(0, 5);

  return (
    <div className="p-4 sm:p-6 bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {role === 'hr' ? 'Dashboard HR' : `Dashboard Karyawan - ${user?.nama || 'Pegawai'}`}
            </h1>
            <div className="flex items-center mt-2">
              <p className="text-sm text-gray-600 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
              <span className={`ml-4 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                role === 'hr' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-blue-100 text-blue-800'
              }`}>
                {role === 'hr' ? 'HR/Administrator' : 'Karyawan'}
              </span>
            </div>
          </div>
          <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r from-hcm-primary/10 to-hcm-secondary/10 text-hcm-primary border border-hcm-primary/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            Online
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <div className="bg-white rounded-xl p-5 shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-blue-100 text-blue-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-medium text-gray-600">Total Karyawan</h3>
                <p className="text-2xl font-bold text-gray-900 mt-1">{totalEmployees}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-indigo-100 text-indigo-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-medium text-gray-600">Permohonan Cuti</h3>
                <p className="text-2xl font-bold text-gray-900 mt-1">{totalLeaveRequests}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-green-100 text-green-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-medium text-gray-600">Disetujui</h3>
                <p className="text-2xl font-bold text-gray-900 mt-1">{approvedLeaves}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-yellow-100 text-yellow-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-medium text-gray-600">Menunggu</h3>
                <p className="text-2xl font-bold text-gray-900 mt-1">{pendingLeaves}</p>
              </div>
            </div>
          </div>
        </div>

        {/* For HR: Pending Leave Requests */}
        {role === 'hr' && (
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 mb-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Permohonan Cuti Menunggu</h2>
              <Link to="/persetujuan-cuti" className="text-hcm-primary hover:text-hcm-primary/80 hover:underline text-sm font-medium transition-colors">
                Lihat Semua
              </Link>
            </div>
            {pendingLeaveRequests.length > 0 ? (
              <div className="space-y-3">
                {pendingLeaveRequests.slice(0, 3).map(leave => (
                  <div key={leave.id} className="p-4 bg-gray-50 rounded-lg border border-gray-100 transition-colors hover:bg-gray-100">
                    <div className="flex justify-between">
                      <div>
                        <p className="font-medium text-gray-900">{employees.find(emp => emp.id === leave.employeeId)?.nama}</p>
                        <p className="text-sm text-gray-600">{leave.jenisCuti} - {leave.jumlahHari} hari</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">{leave.tanggalMulai} s/d {leave.tanggalSelesai}</p>
                        <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium mt-1 inline-block">
                          Menunggu
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4 bg-gray-50 rounded-lg">Tidak ada permohonan cuti menunggu</p>
            )}
          </div>
        )}

        {/* For Employee: Their Leave Requests */}
        {role === 'karyawan' && user && (
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 mb-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Riwayat Cuti Saya</h2>
              <Link to={`/cuti/riwayat/${user.id}`} className="text-hcm-primary hover:text-hcm-primary/80 hover:underline text-sm font-medium transition-colors">
                Lihat Semua
              </Link>
            </div>
            {userLeaveRequests.length > 0 ? (
              <div className="space-y-3">
                {userLeaveRequests.slice(0, 3).map(leave => (
                  <div key={leave.id} className="p-4 bg-gray-50 rounded-lg border border-gray-100 transition-colors hover:bg-gray-100">
                    <div className="flex justify-between">
                      <div>
                        <p className="font-medium text-gray-900">{leave.jenisCuti}</p>
                        <p className="text-sm text-gray-600">{leave.jumlahHari} hari</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">{leave.tanggalMulai} s/d {leave.tanggalSelesai}</p>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium mt-1 inline-block ${
                          leave.status === 'disetujui'
                            ? 'bg-green-100 text-green-800'
                            : leave.status === 'ditolak'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {leave.status === 'disetujui' ? 'Disetujui' :
                           leave.status === 'ditolak' ? 'Ditolak' : 'Menunggu'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4 bg-gray-50 rounded-lg">Anda belum memiliki riwayat cuti</p>
            )}
          </div>
        )}

        {/* Recent Leave Requests (different content based on role) */}
        {role === 'hr' ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 transition-all duration-300 hover:shadow-md">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Permohonan Cuti Terbaru dari Semua Karyawan</h2>
            {recentLeaves.length > 0 ? (
              <div>
                {recentLeaves.map(leave => {
                  const employee = employees.find(emp => emp.id === leave.employeeId);
                  return (
                    <div key={leave.id} className="border-b border-gray-200 pb-4 mb-4 last:border-0 last:mb-0">
                      <div className="flex justify-between">
                        <div>
                          <p className="font-medium">{employee?.nama}</p>
                          <p className="text-sm text-gray-600">{leave.jenisCuti} - {leave.jumlahHari} hari</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">{leave.tanggalMulai} s/d {leave.tanggalSelesai}</p>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            leave.status === 'disetujui'
                              ? 'bg-green-100 text-green-800'
                              : leave.status === 'ditolak'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {leave.status === 'disetujui' ? 'Disetujui' :
                             leave.status === 'ditolak' ? 'Ditolak' : 'Menunggu'}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">Tidak ada permohonan cuti terbaru</p>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 transition-all duration-300 hover:shadow-md">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Info Cuti Saya</h2>
            {user ? (
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-700">Sisa Cuti Tahunan</p>
                    <p className="text-sm text-gray-600">Hak cuti yang belum digunakan</p>
                  </div>
                  <p className="text-2xl font-bold text-blue-600">{user.sisaCuti} hari</p>
                </div>
                
                {userLeaveRequests.length > 0 ? (
                  <div>
                    <p className="font-medium text-gray-700 mb-2">Status Cuti Terakhir:</p>
                    {userLeaveRequests.slice(0, 1).map(leave => (
                      <div key={leave.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium">{leave.jenisCuti} • {leave.jumlahHari} hari</p>
                          <p className="text-sm text-gray-600">{leave.tanggalMulai} s/d {leave.tanggalSelesai}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          leave.status === 'disetujui'
                            ? 'bg-green-100 text-green-800'
                            : leave.status === 'ditolak'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {leave.status === 'disetujui' ? 'Disetujui' :
                           leave.status === 'ditolak' ? 'Ditolak' : 'Menunggu'}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4 text-gray-500">
                    Anda belum mengajukan permohonan cuti
                  </div>
                )}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">Silakan login untuk melihat informasi cuti Anda</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;