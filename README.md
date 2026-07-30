# Human Capital Management System

A Human Capital Management (HCM) application developed using **Kotlin** as part of the **Object-Oriented Programming** course.

The system digitalizes employee administration by providing employee management, leave request processing, leave balance calculation, and RESTful API integration while applying core Object-Oriented Programming concepts such as encapsulation, inheritance, abstraction, and polymorphism.

![Kotlin](https://img.shields.io/badge/Kotlin-7F52FF?style=flat&logo=kotlin&logoColor=white)
![Object-Oriented Programming](https://img.shields.io/badge/Object--Oriented%20Programming-blue?style=flat)
![REST API](https://img.shields.io/badge/REST-API-green?style=flat)
![Postman](https://img.shields.io/badge/Postman-FF6C37?style=flat&logo=postman&logoColor=white)

---

## Overview

Human Capital Management System is an application designed to simplify employee administration through digital workflows.

The system enables users to manage employee information, process leave requests, validate approvals, and automatically calculate leave balances. RESTful APIs are implemented to support data communication, while Postman is used to test and validate each endpoint throughout development.

This project was developed collaboratively as the final project for the **Object-Oriented Programming** course.

---

## Features

- Employee management
- Leave request management
- Leave approval workflow
- Automatic leave balance calculation
- Employee data validation
- RESTful API integration
- API testing using Postman
- Object-Oriented Programming implementation

---

## Tech Stack

### Programming Language

- Kotlin

### Software Architecture

- Object-Oriented Programming (OOP)

### API

- REST API

### API Testing

- Postman

### Development Tools

- IntelliJ IDEA
- Git
- GitHub

---

## Object-Oriented Programming Concepts

The project applies several core OOP principles:

- Encapsulation
- Inheritance
- Polymorphism
- Abstraction

---

## Application Workflow

```text
User
   │
   ▼
Send API Request
   │
   ▼
REST API Endpoint
   │
   ▼
Business Logic
   │
   ▼
Employee & Leave Processing
   │
   ▼
Database
   │
   ▼
JSON Response
   │
   ▼
Client Application
```

---

## System Architecture

```text
            Client
               │
               ▼
        REST API Request
               │
               ▼
         Kotlin Backend
               │
     ┌─────────┼─────────┐
     ▼         ▼         ▼
 Employee    Leave    Validation
  Module     Module     Module
     │         │          │
     └─────────┼──────────┘
               ▼
            Database
               │
               ▼
         JSON Response
```

---

## Project Structure

```text
src/
gradle/
.idea/
README.md
```

---

## Team

This project was collaboratively developed by:

- **Mutia Nur Khalifa**
- **Chesya Kinanti**

as part of the **Object-Oriented Programming** course at **Politeknik Manufaktur Negeri Bandung**.

---

## Future Improvements

- Authentication & Authorization
- Role-Based Access Control (RBAC)
- Employee attendance management
- Payroll management module
- Performance evaluation module
- Dashboard & analytics
- API documentation (Swagger/OpenAPI)
- Database optimization
- Cloud deployment

---

## Developers

Developed collaboratively by:

- **Mutia Nur Khalifa**
- **Chesya Kinanti**

**Industrial Informatics Engineering**  
**Politeknik Manufaktur Negeri Bandung**
