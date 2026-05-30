# Installation & Setup Guide

Step-by-step guide to set up and run the Library Management System.

## Prerequisites

- **Node.js** v14+ ([Download](https://nodejs.org/))
- **npm** (comes with Node.js)
- **SQL Server** (Local or Cloud/Azure)
- **Text Editor/IDE** (VS Code recommended)

## Step 1: Clone or Copy Project

```bash
cd /workspaces/quanLyThuVien
```

## Step 2: Install Node Packages

```bash
npm install
```

This installs dependencies:
- `express` - Web framework
- `mssql` - SQL Server driver
- `dotenv` - Environment variables
- `cors` - Cross-origin support
- `body-parser` - JSON parsing
- `nodemon` - Development server (auto-reload)

## Step 3: Configure Database

### Option A: Local SQL Server

1. Create `.env` file from template:
```bash
cp .env.example .env
```

2. Edit `.env`:
```
DB_SERVER=localhost
DB_USER=sa
DB_PASSWORD=YourPassword
DB_NAME=quanLyThuVien
DB_ENCRYPT=false
DB_TRUST_CERTIFICATE=true
PORT=3000
```

### Option B: Azure SQL Database

1. Get connection details from Azure Portal
2. Edit `.env`:
```
DB_SERVER=servername.database.windows.net
DB_USER=username@servername
DB_PASSWORD=YourStrongPassword
DB_NAME=quanLyThuVien
DB_ENCRYPT=true
DB_TRUST_CERTIFICATE=false
```

## Step 4: Create Database & Tables

### Option 1: SQL Server Management Studio (SSMS)

1. Open SSMS
2. Connect to your server
3. Open `database.sql`
4. Click "Execute" (F5)

### Option 2: Command Line (sqlcmd)

```bash
sqlcmd -S localhost -U sa -P YourPassword -i database.sql
```

### Option 3: Azure SQL

```bash
sqlcmd -S servername.database.windows.net -U username -P password -d quanLyThuVien -i database.sql
```

## Step 5: Start Server

### Production Mode
```bash
npm start
```

### Development Mode (with auto-reload)
```bash
npm run dev
```

Expected output:
```
✓ Database connected successfully
✓ Server running on http://localhost:3000
✓ API available at http://localhost:3000/api/borrowers
```

## Step 6: Test API

Open browser or terminal:

```bash
# Simple test
curl http://localhost:3000/api/borrowers
```

You should see JSON response with sample data.

## Verification Checklist

- [ ] Node.js installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] Dependencies installed (`npm list`)
- [ ] `.env` file created and configured
- [ ] Database created and tables populated
- [ ] Server starts without errors
- [ ] API returns data on GET /api/borrowers

## Troubleshooting

### "Cannot find module 'mssql'"
```bash
npm install mssql
```

### "Connection timeout"
- Check SQL Server is running
- Verify IP/hostname in `.env`
- Check firewall rules (Azure)

### "Login failed"
- Verify username and password
- Ensure database user has permissions
- Try connecting with SSMS first

### "Database already exists"
```sql
DROP DATABASE quanLyThuVien;
-- Then run database.sql again
```

### Port 3000 already in use
Change PORT in `.env` or:
```bash
# Linux/Mac
lsof -i :3000
kill -9 <PID>

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

## Next Steps

1. Read [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
2. Review [TEST_GUIDE.md](TEST_GUIDE.md)
3. Explore source code in `src/` folder
4. Extend with more entities (Books, Loans, etc.)

## Quick Links

- [Database Schema](database.sql)
- [Environment Config](.env.example)
- [Main Server File](server.js)
- [API Routes](src/routes/nguoiMuonSachRoutes.js)
- [Database Connection](src/config/database.js)
