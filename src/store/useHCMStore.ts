import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Employee {
  id: number;
  nama: string;
  email: string;
  jabatan: string;
  departemen: string;
  sisaCuti: number;
}

export interface LeaveRequest {
  id: number;
  employeeId: number;
  jenisCuti: string;
  tanggalMulai: string;
  tanggalSelesai: string;
  alasan: string;
  status: 'menunggu' | 'disetujui' | 'ditolak';
  jumlahHari: number;
}

interface HCMStore {
  isAuthenticated: boolean;
  role: 'karyawan' | 'hr' | null;
  user: Employee | null;
  employees: Employee[];
  leaveRequests: LeaveRequest[];
  login: (role: 'karyawan' | 'hr', userId: number) => void;
  logout: () => void;
  addEmployee: (employee: Omit<Employee, 'id' | 'sisaCuti'>) => void;
  updateEmployee: (id: number, data: Partial<Employee>) => void;
  deleteEmployee: (id: number) => void;
  addLeaveRequest: (request: Omit<LeaveRequest, 'id' | 'status'>) => void;
  updateLeaveRequest: (id: number, status: 'disetujui' | 'ditolak') => void;
  setCurrentUser: (employee: Employee) => void;
}

export const useHCMStore = create<HCMStore>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      role: null,
      user: null,
      employees: [
        { id: 1, nama: 'Ahmad Fauzi', email: 'ahmad@example.com', jabatan: 'Software Engineer', departemen: 'IT', sisaCuti: 8 },
        { id: 2, nama: 'Siti Nurhaliza', email: 'siti@example.com', jabatan: 'HR Manager', departemen: 'HR', sisaCuti: 12 },
        { id: 3, nama: 'Budi Santoso', email: 'budi@example.com', jabatan: 'Marketing Specialist', departemen: 'Marketing', sisaCuti: 5 },
      ],
      leaveRequests: [
        { id: 1, employeeId: 1, jenisCuti: 'Tahunan', tanggalMulai: '2023-06-01', tanggalSelesai: '2023-06-05', alasan: 'Liburan keluarga', status: 'disetujui', jumlahHari: 5 },
        { id: 2, employeeId: 2, jenisCuti: 'Sakit', tanggalMulai: '2023-06-10', tanggalSelesai: '2023-06-12', alasan: 'Sakit flu', status: 'disetujui', jumlahHari: 3 },
        { id: 3, employeeId: 3, jenisCuti: 'Tahunan', tanggalMulai: '2023-07-15', tanggalSelesai: '2023-07-20', alasan: 'Liburan tahunan', status: 'menunggu', jumlahHari: 6 },
      ],
      
      login: (role, userId) => {
        const employees = get().employees;
        const user = employees.find(emp => emp.id === userId) || null;
        
        set({ 
          isAuthenticated: true, 
          role,
          user
        });
      },
      
      logout: () => {
        set({ 
          isAuthenticated: false, 
          role: null,
          user: null 
        });
      },
      
      addEmployee: (employee) => {
        const newEmployee = {
          ...employee,
          id: Math.max(0, ...get().employees.map(e => e.id)) + 1,
          sisaCuti: 12, // Default cuti tahunan
        };
        set((state) => ({ employees: [...state.employees, newEmployee] }));
      },
      
      updateEmployee: (id, data) => {
        set((state) => ({
          employees: state.employees.map(emp => 
            emp.id === id ? { ...emp, ...data } : emp
          )
        }));
      },
      
      deleteEmployee: (id) => {
        set((state) => ({
          employees: state.employees.filter(emp => emp.id !== id),
          leaveRequests: state.leaveRequests.filter(req => req.employeeId !== id)
        }));
      },
      
      addLeaveRequest: (request) => {
        const newRequest = {
          ...request,
          id: Math.max(0, ...get().leaveRequests.map(r => r.id)) + 1,
          status: 'menunggu' as const,
        };
        set((state) => ({ 
          leaveRequests: [...state.leaveRequests, newRequest],
          // Update employee's remaining leave
          employees: state.employees.map(emp => 
            emp.id === request.employeeId 
              ? { ...emp, sisaCuti: emp.sisaCuti - request.jumlahHari } 
              : emp
          )
        }));
      },
      
      updateLeaveRequest: (id, status) => {
        set((state) => {
          const request = state.leaveRequests.find(req => req.id === id);
          if (!request) return state;
          
          // If changing status to something other than current, update employee's leave balance
          const newState = { ...state };
          const updatedRequests = state.leaveRequests.map(req => 
            req.id === id ? { ...req, status } : req
          );
          
          // Adjust employee's leave balance based on status change
          newState.leaveRequests = updatedRequests;
          
          return newState;
        });
      },
      
      setCurrentUser: (employee) => {
        set({ user: employee });
      }
    }),
    {
      name: 'hcm-storage',
    }
  )
);

// Helper function to calculate days difference
const calculateDaysDifference = (startDate: string, endDate: string): number => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // +1 to include both start and end date
  return diffDays;
};