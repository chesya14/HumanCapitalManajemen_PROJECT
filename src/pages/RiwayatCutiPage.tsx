
import { useParams, useNavigate } from 'react-router-dom';
import { useHCMStore } from '../store/useHCMStore';
import CardCuti from '../components/CardCuti';

const RiwayatCutiPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { employees, leaveRequests, user } = useHCMStore();

  // If no ID is provided in the URL, redirect to the current user's history
  if (!id) {
    if (user) {
      navigate(`/cuti/riwayat/${user.id}`);
      return null;
    } else {
      return (
        <div className="p-4 sm:p-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen flex items-center justify-center">
          <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 text-center max-w-md w-full">
            <div className="mx-auto h-16 w-16 rounded-full bg-gradient-to-r from-hcm-primary to-hcm-secondary flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Silakan login terlebih dahulu</h2>
            <p className="text-gray-600">Anda harus login untuk mengakses riwayat cuti</p>
          </div>
        </div>
      );
    }
  }

  // Convert the route parameter to number
  const employeeId = parseInt(id, 10);

  // Find the employee
  const employee = employees.find(emp => emp.id === employeeId);

  // For employee users, only allow viewing their own history
  if (user && user.id !== employeeId) {
    return (
      <div className="p-4 sm:p-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen flex items-center justify-center">
        <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 text-center max-w-md w-full">
          <div className="mx-auto h-16 w-16 rounded-full bg-gradient-to-r from-yellow-100 to-yellow-200 flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Akses Ditolak</h2>
          <p className="text-gray-600">Anda hanya dapat melihat riwayat cuti Anda sendiri</p>
        </div>
      </div>
    );
  }

  // Filter leave requests for this employee
  const employeeLeaveRequests = leaveRequests.filter(req => req.employeeId === employeeId);

  // Calculate statistics
  const approvedLeaves = employeeLeaveRequests.filter(req => req.status === 'disetujui').length;
  const rejectedLeaves = employeeLeaveRequests.filter(req => req.status === 'ditolak').length;
  const pendingLeaves = employeeLeaveRequests.filter(req => req.status === 'menunggu').length;

  return (
    <div className="p-4 sm:p-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Riwayat Cuti</h1>
            <p className="text-sm text-gray-600 mt-1">Daftar permohonan cuti karyawan</p>
          </div>
          {employee && (
            <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-gradient-to-r from-hcm-primary to-hcm-secondary flex items-center justify-center text-white font-bold mr-3">
                  {employee.nama.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{employee.nama}</p>
                  <p className="text-xs text-gray-600">Sisa Cuti: {employee.sisaCuti} hari</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          <div className="bg-white rounded-xl p-5 shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <h3 className="text-lg font-medium text-gray-700">Disetujui</h3>
            <p className="text-3xl font-bold text-green-600 mt-2">{approvedLeaves}</p>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <h3 className="text-lg font-medium text-gray-700">Ditolak</h3>
            <p className="text-3xl font-bold text-red-600 mt-2">{rejectedLeaves}</p>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <h3 className="text-lg font-medium text-gray-700">Menunggu</h3>
            <p className="text-3xl font-bold text-yellow-600 mt-2">{pendingLeaves}</p>
          </div>
        </div>

        {/* Leave History List */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 transition-all duration-300 hover:shadow-xl">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Daftar Pengajuan Cuti</h2>

          {employeeLeaveRequests.length > 0 ? (
            <div className="space-y-4">
              {employeeLeaveRequests
                .sort((a, b) => new Date(b.tanggalMulai).getTime() - new Date(a.tanggalMulai).getTime())
                .map(leave => (
                  <CardCuti key={leave.id} leave={leave} />
                ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8 bg-gray-50 rounded-lg">Belum ada riwayat cuti</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default RiwayatCutiPage;