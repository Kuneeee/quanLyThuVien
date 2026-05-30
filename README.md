# Library Management System - CRUD Operations

Complete Node.js + Express + SQL Server project for managing book borrowers with full CRUD operations.

## Project Structure

```
quanLyThuVien/
├── src/
│   ├── config/
│   │   └── database.js           # Database connection setup
│   ├── models/
│   │   └── NguoiMuonSach.js      # Data models & queries
│   ├── controllers/
│   │   └── nguoiMuonSachController.js  # Business logic
│   └── routes/
│       └── nguoiMuonSachRoutes.js      # API endpoints
├── server.js                     # Main server file
├── package.json                  # Dependencies
├── database.sql                  # Database schema
├── .env.example                  # Environment variables template
└── README.md                     # This file
```

## Prerequisites

- Node.js (v14 or higher)
- npm
- SQL Server (local or Azure/Cloud)
- Git

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Environment
```bash
cp .env.example .env
# Edit .env with your SQL Server credentials
```

### 3. Create Database
Run `database.sql` on your SQL Server

### 4. Start Server
```bash
npm start           # Production
npm run dev         # Development
```

Server runs on `http://localhost:3000`

## CRUD Operations Summary

| Operation | Method | Endpoint | Description |
|-----------|--------|----------|-------------|
| **C**reate | POST | `/api/borrowers` | Add new borrower |
| **R**ead | GET | `/api/borrowers` | Get all borrowers |
| **R**ead | GET | `/api/borrowers/:id` | Get one borrower |
| **R**ead | GET | `/api/borrowers/search/name?name=...` | Search borrowers |
| **U**pdate | PUT | `/api/borrowers/:id` | Update borrower |
| **D**elete | DELETE | `/api/borrowers/:id` | Delete borrower |

## API Example

```bash
# Get all borrowers
curl http://localhost:3000/api/borrowers

# Create new borrower
curl -X POST http://localhost:3000/api/borrowers \
  -H "Content-Type: application/json" \
  -d '{"tenNguoiMuon":"Nguyễn Văn Test","email":"test@email.com"}'

# Update borrower
curl -X PUT http://localhost:3000/api/borrowers/1 \
  -H "Content-Type: application/json" \
  -d '{"tenNguoiMuon":"Updated Name"}'

# Delete borrower
curl -X DELETE http://localhost:3000/api/borrowers/1
```

## Key Features

✅ Complete CRUD Operations  
✅ SQL Server Integration (Cloud & Local)  
✅ Connection Pooling  
✅ RESTful API  
✅ Error Handling  
✅ Search Functionality  
✅ CORS Support  

## Documentation

- [📖 Installation Guide](INSTALLATION.md)
- [🧪 Testing Guide](TEST_GUIDE.md)
- [🔌 Database Schema](database.sql)
- [⚙️ Server Config](server.js)

## References

- [Express.js Documentation](https://expressjs.com/)
- [Node-mssql Documentation](https://github.com/tediousjs/node-mssql)
- [SQL Server Documentation](https://docs.microsoft.com/sql/)

## License

ISC