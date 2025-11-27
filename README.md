# SQE Assignment 4

## Project Overview
This project contains automated testing for RESTful web APIs using Jest and Frisby, along with performance testing using K6.  
It also includes the Quality & Testing Requirements document for the Final Year Project (FYP).

The assignment covers three tasks:
1. **Task 1:** Web API Test Automation (GET, POST, PUT, DELETE)
2. **Task 2:** Performance Test Automation (Load and Stress tests)
3. **Task 3:** Quality & Testing Requirements documentation

## Folder Structure

SQE_assignment4/
├── tests/ # API Automation Tests (Task 1)
│ └── users.test.js # GET, POST, PUT, DELETE tests
├── performance_tests/ # K6 Load & Stress Tests (Task 2)
│ ├── load_test.js
│ └── stress_test.js
├── screenshots/ # Screenshots for submission
│ ├── task1_api_tests.png
│ ├── task2_load_test.png
│ ├── task2_stress_test.png
│ 
├── SOFTWARE QUALITY ENGINEERIG.docx # Task 3: Word Document
├── package.json
├── package-lock.json
└── README.md


---

## Setup Instructions

1. **Clone the repository**
```bash
git clone https://github.com/AbuzarSial/SQE_assignment4.git
cd SQE_assignment4

->Install dependencies
npm install


->Run API Tests (Task 1)
npm test


->Run Performance Tests (Task 2)
Load Test
->k6 run performance_tests/load_test.js
Stress Test
k6 run performance_tests/stress_test.js


## Task 3 — Quality & Testing Requirements
- Open `SOFTWARE QUALITY ENGINEERIG.docx` to view:
  - Non-Functional Requirements
  - Performance Requirements for Web APIs
  - Security Requirements (based on OWASP checklist)
  - Detailed Test Plan (strategies, tools, scenarios)

---

## Author
- **Abuzar Sial**




