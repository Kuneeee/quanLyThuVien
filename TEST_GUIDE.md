# Testing CRUD Operations

Quick test guide for verifying all CRUD operations work correctly.

## Setup

1. Start the server:
```bash
npm start
```

2. Use Postman, curl, or another HTTP client

## Test Cases

### 1. GET All Borrowers
```bash
curl -X GET http://localhost:3000/api/borrowers
```

Expected: Returns array of all borrowers

### 2. POST - Create New Borrower
```bash
curl -X POST http://localhost:3000/api/borrowers \
  -H "Content-Type: application/json" \
  -d '{
    "tenNguoiMuon": "Lý Trần H",
    "email": "lytyanh@email.com",
    "dienThoai": "0976543210",
    "diaChi": "Quảng Ninh",
    "ngaySinh": "1996-08-14",
    "gioiTinh": "Nữ"
  }'
```

Expected: Returns new MaNguoiMuon (e.g., 6)

### 3. GET - Get Specific Borrower
```bash
curl -X GET http://localhost:3000/api/borrowers/1
```

Expected: Returns borrower with MaNguoiMuon = 1

### 4. GET - Search by Name
```bash
curl -X GET "http://localhost:3000/api/borrowers/search/name?name=Nguyễn"
```

Expected: Returns all borrowers with "Nguyễn" in their name

### 5. PUT - Update Borrower
```bash
curl -X PUT http://localhost:3000/api/borrowers/1 \
  -H "Content-Type: application/json" \
  -d '{
    "tenNguoiMuon": "Nguyễn Văn A - Updated",
    "email": "newemail@example.com"
  }'
```

Expected: Returns rowsAffected = 1

### 6. DELETE - Delete Borrower
```bash
curl -X DELETE http://localhost:3000/api/borrowers/6
```

Expected: Success message (delete the borrower you just created)

## Postman Collection

Import this JSON into Postman:

```json
{
  "info": {
    "name": "Library Management CRUD",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Get All Borrowers",
      "request": {
        "method": "GET",
        "url": "http://localhost:3000/api/borrowers"
      }
    },
    {
      "name": "Create Borrower",
      "request": {
        "method": "POST",
        "url": "http://localhost:3000/api/borrowers",
        "body": {
          "mode": "raw",
          "raw": "{\"tenNguoiMuon\": \"Test\", \"email\": \"test@email.com\"}"
        }
      }
    },
    {
      "name": "Get Borrower by ID",
      "request": {
        "method": "GET",
        "url": "http://localhost:3000/api/borrowers/1"
      }
    },
    {
      "name": "Update Borrower",
      "request": {
        "method": "PUT",
        "url": "http://localhost:3000/api/borrowers/1",
        "body": {
          "mode": "raw",
          "raw": "{\"tenNguoiMuon\": \"Updated Name\"}"
        }
      }
    },
    {
      "name": "Delete Borrower",
      "request": {
        "method": "DELETE",
        "url": "http://localhost:3000/api/borrowers/1"
      }
    }
  ]
}
```

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Connection refused | Check `.env` credentials and SQL Server status |
| Invalid JSON | Verify Content-Type header is application/json |
| Borrower not found | Use correct ID, check GET all first |
| Update returns 0 rows | Verify borrower exists before updating |
