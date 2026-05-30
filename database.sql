-- Create database
CREATE DATABASE quanLyThuVien;

-- Use the database
USE quanLyThuVien;

-- Create NguoiMuonSach table (Book Borrowers)
CREATE TABLE NguoiMuonSach (
    MaNguoiMuon INT PRIMARY KEY IDENTITY(1,1),
    TenNguoiMuon NVARCHAR(100) NOT NULL,
    Email VARCHAR(100),
    DienThoai VARCHAR(20),
    DiaChi NVARCHAR(255),
    NgaySinh DATE,
    GioiTinh NVARCHAR(10),
    NgayTao DATETIME DEFAULT GETDATE(),
    NgayCapNhat DATETIME DEFAULT GETDATE()
);

-- Create index for searching by name
CREATE INDEX idx_TenNguoiMuon ON NguoiMuonSach(TenNguoiMuon);

-- Insert sample data
INSERT INTO NguoiMuonSach (TenNguoiMuon, Email, DienThoai, DiaChi, NgaySinh, GioiTinh)
VALUES 
    (N'Nguyễn Văn A', 'nguyenvana@email.com', '0123456789', N'Hà Nội', '1990-01-15', N'Nam'),
    (N'Trần Thị B', 'tranthib@email.com', '0987654321', N'Sài Gòn', '1995-03-20', N'Nữ'),
    (N'Phạm Văn C', 'phamvanc@email.com', '0912345678', N'Hải Phòng', '2000-06-10', N'Nam'),
    (N'Bùi Thị D', 'buithid@email.com', '0898765432', N'Đà Nẵng', '1988-12-05', N'Nữ'),
    (N'Hoàng Văn E', 'hoangvane@email.com', '0845678901', N'Cần Thơ', '1992-07-25', N'Nam');

-- Select all borrowers
SELECT * FROM NguoiMuonSach;
