import React from 'react';
import { Employee } from '../store/useHCMStore';

interface CardKaryawanProps {
  employee: Employee;
  onEdit?: (employee: Employee) => void;
  onDelete?: (id: number) => void;
}

const CardKaryawan: React.FC<CardKaryawanProps> = ({ employee, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1" role="article" aria-labelledby={`employee-title-${employee.id}`}>
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center mb-3">
            <div className="h-12 w-12 rounded-full bg-gradient-to-r from-hcm-primary to-hcm-secondary flex items-center justify-center text-white font-bold shadow-md mr-3" aria-hidden="true">
              {employee.nama.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3 id={`employee-title-${employee.id}`} className="text-lg font-semibold text-gray-900">{employee.nama}</h3>
              <p className="text-gray-600">{employee.jabatan}</p>
            </div>
          </div>
          <p className="text-gray-500 text-sm mb-2">{employee.departemen}</p>
          <div className="mt-3 space-y-1">
            <p className="text-sm text-gray-600 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {employee.email}
            </p>
            <p className="text-sm text-gray-600 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Sisa Cuti: <span className="font-semibold ml-1">{employee.sisaCuti}</span> hari
            </p>
          </div>
        </div>
        <div className="flex flex-col space-y-2" role="group" aria-label="Action buttons">
          {onEdit && (
            <button
              onClick={() => onEdit(employee)}
              className="px-3 py-1.5 bg-gradient-to-r from-hcm-primary to-blue-600 text-white rounded-lg text-sm hover:from-hcm-primary hover:to-blue-700 transition-all duration-200 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-hcm-primary focus:ring-offset-2"
              aria-label={`Edit karyawan ${employee.nama}`}
            >
              Edit
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(employee.id)}
              className="px-3 py-1.5 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg text-sm hover:from-red-600 hover:to-red-700 transition-all duration-200 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              aria-label={`Hapus karyawan ${employee.nama}`}
            >
              Hapus
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CardKaryawan;