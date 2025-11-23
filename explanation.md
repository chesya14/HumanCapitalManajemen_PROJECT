# Human Capital Management (HCM) System - Project Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [Core Components](#core-components)
5. [API Endpoints](#api-endpoints)
6. [Data Models](#data-models)
7. [Business Logic](#business-logic)
8. [Repository Pattern](#repository-pattern)
9. [Policy System](#policy-system)
10. [Testing](#testing)

## Project Overview

This is a Human Capital Management (HCM) system built with Kotlin and Ktor. It provides RESTful API endpoints for managing employee data and leave applications. The system allows employees to register, apply for different types of leave, and track their leave history. It also implements a policy system that validates leave requests based on company rules.

## Technology Stack

- **Language**: Kotlin (JVM 24)
- **Web Framework**: Ktor (version 2.3.11)
- **Server Engine**: Netty
- **JSON Serialization**: kotlinx.serialization
- **Build Tool**: Gradle (Kotlin DSL)
- **Logging**: Logback
- **Testing**: JUnit 5

## Project Structure

```
src/
├── main/
│   └── kotlin/
│       ├── Main.kt                    # Application entry point
│       └── hcm/                      # Main HCM package
│           ├── routes/               # API route definitions
│           │   └── routes.kt
│           ├── layanan/              # Business logic layer
│           │   └── LayananHCM.kt
│           ├── model/                # Data models
│           │   ├── enums/            # Enumerations
│           │   │   ├── JenisCuti.kt
│           │   │   └── StatusCuti.kt
│           │   ├── Karyawan.kt       # Employee model
│           │   ├── PermohonanCuti.kt # Leave request model
│           │   └── SaldoCuti.kt      # Leave balance model
│           ├── repository/           # Data persistence layer
│           │   ├── Repositori.kt
│           │   └── RepositoriKaryawan.kt
│           └── kebijakan/            # Policy system
│               ├── KebijakanCuti.kt
│               ├── KebijakanCutiTahunan.kt
│               └── KebijakanCutiSakit.kt
└── test/
    └── kotlin/
        └── hcm/
            └── LayananHCMTest.kt     # Unit tests
```

## Core Components

### 1. Main Application (Main.kt)
The main entry point of the application that starts the Ktor server on port 8081. It:
- Configures content negotiation for JSON serialization
- Sets up routing to the HCM routes
- Uses the Netty engine for handling HTTP requests

### 2. Routes Layer (routes.kt)
Handles the API endpoints for:
- Employee management (`/karyawan`)
- Leave management (`/cuti`)

It includes request data classes for handling JSON input:
- `KaryawanRequest`: For employee registration
- `CutiRequest`: For leave application

### 3. Business Logic Layer (LayananHCM.kt)
Contains the core business logic:
- Employee registration and retrieval
- Leave application and approval
- Leave balance management
- Policy validation

### 4. Data Models
- `Karyawan`: Represents an employee with ID, name, email, position, department
- `PermohonanCuti`: Represents a leave request with dates, type, reason, and status
- `SaldoCuti`: Manages leave balance and usage tracking

## API Endpoints

### Employee Management
- `GET /karyawan`: Retrieve all employees
- `POST /karyawan`: Register a new employee

### Leave Management
- `POST /cuti/ajukan`: Apply for leave
- `GET /cuti/riwayat/{id}`: Get leave history for a specific employee

## Data Models

### Employee Model (Karyawan.kt)
Represents an employee with the following properties:
- `id`: Unique identifier (auto-generated)
- `nama`: Name
- `email`: Email address
- `jabatan`: Job position
- `departemen`: Department
- `saldoCuti`: Available leave balance

Provides methods to manage leave balance safely.

### Leave Request Model (PermohonanCuti.kt)
Represents a leave application with:
- `id`: Unique identifier for the request
- `idKaryawan`: Employee ID making the request
- `jenisCuti`: Type of leave (annual, sick, unpaid)
- `tanggalMulai`/`tanggalSelesai`: Start and end dates
- `alasan`: Reason for leave
- `status`: Current status (pending, approved, rejected)
- `tanggalDiajukan`: Date when request was made

Calculates the number of days for the leave period.

### Leave Balance Model (SaldoCuti.kt)
Tracks leave usage for an employee:
- `idKaryawan`: Employee ID
- `tahun`: Year of the balance
- `kuotaTahunan`: Annual leave quota
- `terpakai`: Used leave days

## Business Logic

### Employee Registration
The system automatically generates a unique ID for each employee (format: K followed by 3 digits) and assigns them an initial leave balance of 12 days. The employee is stored in both the in-memory collection and the repository.

### Leave Application Process
1. Employees can apply for different types of leave
2. Requests are stored with a unique ID (format: P followed by 4 digits)
3. Requests start with 'MENUNGGU' (pending) status
4. The system validates requests against company policies

### Leave Approval Process
The system validates leave requests against specific policies:
- Annual leave requests are validated against maximum days allowed
- Sick leave has different validation rules
- If valid, the system reduces the employee's leave balance

## Repository Pattern

### Interface (Repositori.kt)
Generic repository interface with CRUD operations:
- `cariById`: Find by ID
- `cariSemua`: Find all
- `simpan`: Save an entity
- `hapus`: Delete by ID

### Implementation (RepositoriKaryawan.kt)
Concrete implementation for Employee entities with in-memory storage using a HashMap and additional department-based search functionality.

## Policy System

### Base Class (KebijakanCuti.kt)
Abstract class defining the contract for leave policies:
- `maksHariPerPermintaan`: Maximum days per request
- `perluPersetujuan`: Whether approval is required
- `validasiPermohonan`: Validation method
- `hitungPotongan`: Calculation for deductions

### Annual Leave Policy (KebijakanCutiTahunan.kt)
- Maximum 12 days per request
- Requires approval
- Deducts actual days from balance

### Sick Leave Policy (KebijakanCutiSakit.kt)
- Maximum 30 days per request
- Does not require approval
- No deduction from balance

## Enums

### Leave Types (JenisCuti.kt)
- `TAHUNAN`: Annual leave
- `SAKIT`: Sick leave
- `TANPA_BAYAR`: Unpaid leave

### Status Types (StatusCuti.kt)
- `MENUNGGU`: Pending
- `DISETUJUI`: Approved
- `DITOLAK`: Rejected

## Testing

The project includes unit tests for the main business logic in `LayananHCMTest.kt`:
- Employee registration test
- Leave application test
- Leave approval test
- Leave rejection test

Tests verify that all CRUD operations work correctly and that business rules are enforced properly.

## Dependencies

The project uses:
- Ktor for web framework and HTTP handling
- Kotlinx.serialization for JSON processing
- Netty as the underlying server engine
- JUnit for testing
- Logback for logging

## Configuration

The build configuration (build.gradle.kts) specifies:
- Kotlin version 2.2.0
- JVM toolchain 24 (Java 24)
- Ktor server dependencies
- Serialization plugin
- JUnit 5 for testing

## Running the Application

To run the application:
1. Ensure Java 24 is installed
2. Execute `gradlew run` in the project root directory
3. The server will start on port 8081
4. API endpoints will be available at http://localhost:8081

## Architecture Pattern

The application follows a layered architecture:
1. **Presentation Layer**: API routes and HTTP handling
2. **Business Logic Layer**: Service classes with business rules
3. **Data Layer**: Models and repositories
4. **Policy Layer**: Business rule enforcement

This separation ensures maintainability and testability of the application.