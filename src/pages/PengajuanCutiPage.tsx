import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useHCMStore } from '../store/useHCMStore';
import { validateLeaveRequest, formatDateForInput, calculateDaysDifference } from '../utils/formatDate';

const PengajuanCutiPage = () => {
  const { user, addLeaveRequest } = useHCMStore();
  const [formData, setFormData] = useState({
    jenisCuti: 'Tahunan',
    tanggalMulai: formatDateForInput(new Date()),
    tanggalSelesai: formatDateForInput(new Date()),
    alasan: ''
  });
  const [medicalCertificate, setMedicalCertificate] = useState<File | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
      if (!validTypes.includes(file.type)) {
        alert('Hanya file JPG, PNG, atau PDF yang diperbolehkan');
        return;
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Ukuran file maksimal 5MB');
        return;
      }
      
      setMedicalCertificate(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      alert('Silakan login terlebih dahulu');
      return;
    }

    // Validate form
    const validation = validateLeaveRequest(
      formData.tanggalMulai,
      formData.tanggalSelesai,
      formData.alasan,
      user.sisaCuti
    );

    // Check if medical certificate is required for sick leave
    if (formData.jenisCuti === 'Sakit' && !medicalCertificate) {
      validation.errors.push('Surat keterangan dokter wajib dilampirkan untuk cuti sakit');
      validation.isValid = false;
    }

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    // If validation passes, submit the request
    setIsSubmitting(true);

    // In a real app, you would call the API here and upload the file
    // await ajukanCuti({...formData, employeeId: user.id, medicalCertificate});

    // For this example, we'll just update the store without the file
    // Calculate number of days between start and end dates using utility function
    const jumlahHari = calculateDaysDifference(formData.tanggalMulai, formData.tanggalSelesai);

    addLeaveRequest({
      ...formData,
      employeeId: user.id,
      jumlahHari: jumlahHari,
    });

    // Reset form
    setFormData({
      jenisCuti: 'Tahunan',
      tanggalMulai: formatDateForInput(new Date()),
      tanggalSelesai: formatDateForInput(new Date()),
      alasan: ''
    });
    setMedicalCertificate(null);

    setErrors([]);
    setIsSubmitting(false);

    // Redirect to history page
    navigate(`/cuti/riwayat/${user.id}`);
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div className="p-4 sm:p-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg border border-gray-100 p-6 transition-all duration-300 hover:shadow-xl">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Ajukan Cuti</h1>
        <p className="text-sm text-gray-600 mb-6">Formulir permohonan cuti karyawan</p>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="jenisCuti">
              Jenis Cuti
            </label>
            <select
              id="jenisCuti"
              name="jenisCuti"
              value={formData.jenisCuti}
              onChange={handleChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hcm-primary focus:border-transparent transition-all duration-200 shadow-sm"
            >
              <option value="Tahunan">Tahunan (maks 12 hari)</option>
              <option value="Sakit">Sakit</option>
              <option value="Tanpa Bayar">Tanpa Bayar</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="tanggalMulai">
                Tanggal Mulai
              </label>
              <input
                type="date"
                id="tanggalMulai"
                name="tanggalMulai"
                value={formData.tanggalMulai}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hcm-primary focus:border-transparent transition-all duration-200 shadow-sm"
              />
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="tanggalSelesai">
                Tanggal Selesai
              </label>
              <input
                type="date"
                id="tanggalSelesai"
                name="tanggalSelesai"
                value={formData.tanggalSelesai}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hcm-primary focus:border-transparent transition-all duration-200 shadow-sm"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="alasan">
              Alasan Cuti
            </label>
            <textarea
              id="alasan"
              name="alasan"
              value={formData.alasan}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hcm-primary focus:border-transparent transition-all duration-200 shadow-sm"
              placeholder="Tulis alasan pengajuan cuti..."
            ></textarea>
          </div>

          {/* Conditionally show medical certificate requirement */}
          {formData.jenisCuti === 'Sakit' && (
            <div className="mb-4 p-4 bg-red-50 rounded-lg border border-red-200">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">Perhatian</h3>
                  <div className="mt-2 text-sm text-red-700">
                    <p>Untuk cuti sakit, wajib melampirkan surat keterangan dokter.</p>
                    <p className="mt-1">Surat keterangan dokter harus diserahkan maksimal 2x24 jam setelah hari pertama cuti.</p>
                  </div>
                </div>
              </div>
              
              {/* File upload for medical certificate */}
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Lampirkan Surat Keterangan Dokter</label>
                <div className="flex items-center justify-center w-full">
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <svg className="w-8 h-8 mb-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
                      </svg>
                      <p className="mb-2 text-sm text-gray-500">
                        <span className="font-semibold">Klik untuk mengunggah</span> atau seret file ke sini
                      </p>
                      <p className="text-xs text-gray-500">JPG, PNG, PDF (MAX. 5MB)</p>
                    </div>
                    <input 
                      id="medical-certificate" 
                      type="file" 
                      className="hidden" 
                      accept=".jpg,.jpeg,.png,.pdf"
                      onChange={handleFileChange}
                    />
              {medicalCertificate && (
                <div className="mt-2 text-xs text-green-600 flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  {medicalCertificate.name} ({(medicalCertificate.size / 1024).toFixed(1)} KB)
                </div>
              )}
                  </label>
                </div>
                <p className="mt-1 text-xs text-gray-500">Unggah surat keterangan dokter dalam format JPG, PNG atau PDF</p>
              </div>
            </div>
          )}

          <div className="mb-4 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-medium text-gray-800 mb-2">Informasi Cuti</h3>
            <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
              <li>Sisa cuti tahunan Anda: <span className="font-semibold">{user.sisaCuti}</span> hari</li>
              <li>Jenis cuti tahunan maksimal 12 hari per tahun</li>
              {formData.jenisCuti === 'Sakit' && (
                <li>Cuti sakit perlu bukti dokter</li>
              )}
            </ul>
          </div>

          {errors.length > 0 && (
            <div className="mb-4 p-4 bg-red-50 text-red-700 rounded-lg">
              <ul className="list-disc pl-5 space-y-1">
                {errors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-4 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-200 shadow-sm"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-4 py-2.5 text-sm font-medium text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 ${
                isSubmitting ? 'bg-blue-400 cursor-not-allowed' : 'bg-gradient-to-r from-hcm-primary to-blue-700 hover:from-hcm-primary hover:to-blue-800 transform hover:-translate-y-0.5'
              }`}
            >
              {isSubmitting ? 'Mengajukan...' : 'Ajukan Cuti'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PengajuanCutiPage;