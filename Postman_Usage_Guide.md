# Human Capital Management API - Postman Collection

This repository contains a comprehensive Postman collection to test the Human Capital Management project.

## Setup Instructions

1. Import the collection and environment files into Postman
2. Start your Ktor application on `http://localhost:8081`
3. Select the "Human Capital Management - Local" environment in Postman

## Available Endpoints

### Employee Management
- `GET /karyawan` - Retrieve all employees
- `POST /karyawan` - Create a new employee

### Leave Management
- `POST /cuti/ajukan` - Submit a leave request
- `GET /cuti/riwayat/{id}` - Get leave history for an employee

## Environment Variables
- `host`: localhost
- `port`: 8081
- `baseUrl`: http://localhost:8081
- `karyawanId`: (will store the ID of the last created employee)
- `cutiId`: (will store the ID of the last created leave request)

## Testing Flow

1. Create a new employee using the POST `/karyawan` endpoint
2. Copy the employee ID from the response to use in leave requests
3. Submit a leave request using the POST `/cuti/ajukan` endpoint
4. Check the leave history using the GET `/cuti/riwayat/{id}` endpoint

## Example Request Bodies

### Create Employee
```json
{
  "nama": "Budi Santoso",
  "email": "budi.santoso@company.com",
  "jabatan": "Software Engineer",
  "departemen": "Engineering"
}
```

### Submit Leave Request
```json
{
  "idKaryawan": "K123",
  "jenisCuti": "TAHUNAN",
  "tanggalMulai": "2024-12-20",
  "tanggalSelesai": "2024-12-25",
  "alasan": "Libur Natal dan Tahun Baru"
}
```

## Expected Response Formats

### Employee Response
```json
{
  "id": "K123",
  "nama": "Budi Santoso",
  "email": "budi.santoso@company.com",
  "jabatan": "Software Engineer",
  "departemen": "Engineering",
  "saldoCuti": 12
}
```

### Leave Request Response
```json
{
  "id": "P1234",
  "idKaryawan": "K123",
  "jenisCuti": "TAHUNAN",
  "tanggalMulai": "2024-12-20",
  "tanggalSelesai": "2024-12-25",
  "alasan": "Libur Natal dan Tahun Baru",
  "status": "MENUNGGU",
  "tanggalDiajukan": "2024-11-06"
}
```

## Leave Types
- `TAHUNAN` - Annual leave
- `SAKIT` - Sick leave
- `TANPA_BAYAR` - Unpaid leave

## Status Values
- `MENUNGGU` - Pending
- `DISETUJUI` - Approved
- `DITOLAK` - Rejected