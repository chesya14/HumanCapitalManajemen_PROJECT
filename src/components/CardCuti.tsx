import React from 'react';
import { LeaveRequest } from '../store/useHCMStore';
import { formatDate } from '../utils/formatDate';

interface CardCutiProps {
  leave: LeaveRequest;
  onApprove?: (id: number) => void;
  onReject?: (id: number) => void;
}

const CardCuti: React.FC<CardCutiProps> = ({ leave, onApprove, onReject }) => {
  // Function to get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'disetujui':
        return 'bg-green-100 text-green-800';
      case 'ditolak':
        return 'bg-red-100 text-red-800';
      case 'menunggu':
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  // Function to get status text
  const getStatusText = (status: string) => {
    switch (status) {
      case 'disetujui':
        return 'Disetujui';
      case 'ditolak':
        return 'Ditolak';
      case 'menunggu':
      default:
        return 'Menunggu';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-5 mb-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-1" role="article" aria-labelledby={`cuti-title-${leave.id}`}>
      <div className="flex justify-between items-start">
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-r from-blue-100 to-blue-200 flex items-center justify-center shadow-md" aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h3 id={`cuti-title-${leave.id}`} className="text-lg font-semibold text-gray-900 truncate">{leave.jenisCuti}</h3>
              <span className={`inline-flex px-3 py-1 mt-1 rounded-full text-xs font-medium ${getStatusColor(leave.status)}`} 
                aria-label={`Status: ${getStatusText(leave.status)}`}>
                {getStatusText(leave.status)}
              </span>
            </div>
          </div>
          <div className="mt-4 space-y-3">
            <div className="flex items-center text-sm text-gray-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="font-medium">Tanggal:</span> {formatDate(leave.tanggalMulai)} - {formatDate(leave.tanggalSelesai)}
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-medium">Jumlah Hari:</span> {leave.jumlahHari}
            </div>
            <div className="flex items-start text-sm text-gray-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 mt-0.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
              </svg>
              <span className="font-medium">Alasan:</span> <span className="ml-1">{leave.alasan}</span>
            </div>
          </div>
        </div>
        {onApprove && onReject && leave.status === 'menunggu' && (
          <div className="flex flex-col space-y-2 ml-4" role="group" aria-label="Action buttons">
            <button
              onClick={() => onApprove(leave.id)}
              className="px-4 py-2.5 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg text-sm font-medium hover:from-green-600 hover:to-green-700 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
              aria-label={`Setujui permohonan cuti ${leave.jenisCuti}`}
            >
              Setujui
            </button>
            <button
              onClick={() => onReject(leave.id)}
              className="px-4 py-2.5 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg text-sm font-medium hover:from-red-600 hover:to-red-700 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              aria-label={`Tolak permohonan cuti ${leave.jenisCuti}`}
            >
              Tolak
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CardCuti;