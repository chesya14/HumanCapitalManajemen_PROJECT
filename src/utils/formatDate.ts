// Format date to Indonesian format
export const formatDate = (dateString: string): string => {
  const options: Intl.DateTimeFormatOptions = { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  return new Date(dateString).toLocaleDateString('id-ID', options);
};

// Format date to YYYY-MM-DD for input fields
export const formatDateForInput = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Calculate days between two dates
export const calculateDaysDifference = (startDate: string, endDate: string): number => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // +1 to include both start and end date
  return diffDays;
};

// Validate leave request
export const validateLeaveRequest = (
  startDate: string, 
  endDate: string, 
  reason: string, 
  remainingLeaves: number
): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  // Check if dates are provided
  if (!startDate || !endDate) {
    errors.push('Tanggal mulai dan tanggal selesai harus diisi');
  }
  
  // Check if reason is provided
  if (!reason.trim()) {
    errors.push('Alasan cuti harus diisi');
  }
  
  // Check if start date is not in the past
  if (new Date(startDate) < new Date()) {
    errors.push('Tanggal mulai tidak boleh di masa lalu');
  }
  
  // Check if end date is after start date
  if (new Date(endDate) < new Date(startDate)) {
    errors.push('Tanggal selesai harus setelah tanggal mulai');
  }
  
  // Calculate days difference
  if (startDate && endDate) {
    const days = calculateDaysDifference(startDate, endDate);
    if (days > remainingLeaves) {
      errors.push(`Jumlah hari cuti (${days}) melebihi sisa cuti tahunan (${remainingLeaves})`);
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};