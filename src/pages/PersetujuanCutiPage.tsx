
import { useHCMStore } from '../store/useHCMStore';
import CardCuti from '../components/CardCuti';

const PersetujuanCutiPage = () => {
  const {
    leaveRequests,
    updateLeaveRequest
  } = useHCMStore();

  // Filter only pending leave requests
  const pendingLeaveRequests = leaveRequests.filter(req => req.status === 'menunggu');

  const handleApprove = (id: number) => {
    updateLeaveRequest(id, 'disetujui');
  };

  const handleReject = (id: number) => {
    updateLeaveRequest(id, 'ditolak');
  };

  return (
    <div className="p-4 sm:p-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Persetujuan Cuti</h1>
          <p className="text-sm text-gray-600 mt-1">Kelola permohonan cuti karyawan</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 transition-all duration-300 hover:shadow-xl">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Permohonan Cuti Menunggu</h2>

          {pendingLeaveRequests.length > 0 ? (
            <div className="space-y-4">
              {pendingLeaveRequests.map(leave => {
                return (
                  <CardCuti
                    key={leave.id}
                    leave={leave}
                    onApprove={handleApprove}
                    onReject={handleReject}
                  />
                );
              })}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8 bg-gray-50 rounded-lg">Tidak ada permohonan cuti menunggu</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PersetujuanCutiPage;