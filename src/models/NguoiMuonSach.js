const { executeQuery, executeScalar, sql } = require('../config/database');

/**
 * NguoiMuonSach Model - Handle database operations for book borrowers
 */

/**
 * Get all borrowers
 * @returns {Promise<Array>} List of all borrowers
 */
async function getAll() {
  const query = `
    SELECT *
    FROM NguoiMuonSach
    ORDER BY MaNguoiMuon ASC
  `;
  return await executeQuery(query);
}

/**
 * Get borrower by ID
 * @param {number} maNguoiMuon - Borrower ID
 * @returns {Promise<Object>} Borrower details
 */
async function getById(maNguoiMuon) {
  const query = `
    SELECT *
    FROM NguoiMuonSach
    WHERE MaNguoiMuon = @maNguoiMuon
  `;
  const result = await executeQuery(query, { maNguoiMuon });
  return result.length > 0 ? result[0] : null;
}

/**
 * Search borrowers by name
 * @param {string} tenNguoi - Borrower name (partial)
 * @returns {Promise<Array>} Matching borrowers
 */
async function searchByName(tenNguoi) {
  const query = `
    SELECT *
    FROM NguoiMuonSach
    WHERE TenNguoiMuon LIKE @tenNguoi
    ORDER BY TenNguoiMuon ASC
  `;
  return await executeQuery(query, { tenNguoi: `%${tenNguoi}%` });
}

/**
 * Create new borrower
 * @param {Object} borrowerData - Borrower data
 * @returns {Promise<number>} New borrower ID
 */
async function create(borrowerData) {
  const {
    tenNguoiMuon,
    email,
    dienThoai,
    diaChi,
    ngaySinh,
    gioiTinh
  } = borrowerData;

  const query = `
    INSERT INTO NguoiMuonSach (TenNguoiMuon, Email, DienThoai, DiaChi, NgaySinh, GioiTinh)
    VALUES (@tenNguoiMuon, @email, @dienThoai, @diaChi, @ngaySinh, @gioiTinh);
    SELECT SCOPE_IDENTITY() as MaNguoiMuon;
  `;

  const result = await executeQuery(query, {
    tenNguoiMuon,
    email: email || null,
    dienThoai: dienThoai || null,
    diaChi: diaChi || null,
    ngaySinh: ngaySinh || null,
    gioiTinh: gioiTinh || null
  });

  return result.length > 0 ? result[0].MaNguoiMuon : null;
}

/**
 * Update borrower information
 * @param {number} maNguoiMuon - Borrower ID
 * @param {Object} borrowerData - Updated borrower data
 * @returns {Promise<number>} Number of rows affected
 */
async function update(maNguoiMuon, borrowerData) {
  const {
    tenNguoiMuon,
    email,
    dienThoai,
    diaChi,
    ngaySinh,
    gioiTinh
  } = borrowerData;

  const query = `
    UPDATE NguoiMuonSach
    SET TenNguoiMuon = @tenNguoiMuon,
        Email = @email,
        DienThoai = @dienThoai,
        DiaChi = @diaChi,
        NgaySinh = @ngaySinh,
        GioiTinh = @gioiTinh
    WHERE MaNguoiMuon = @maNguoiMuon
  `;

  const { rowsAffected } = await executeQuery(query, {
    maNguoiMuon,
    tenNguoiMuon,
    email: email || null,
    dienThoai: dienThoai || null,
    diaChi: diaChi || null,
    ngaySinh: ngaySinh || null,
    gioiTinh: gioiTinh || null
  });

  return rowsAffected;
}

/**
 * Delete borrower
 * @param {number} maNguoiMuon - Borrower ID
 * @returns {Promise<number>} Number of rows affected
 */
async function delete_borrower(maNguoiMuon) {
  const query = `
    DELETE FROM NguoiMuonSach
    WHERE MaNguoiMuon = @maNguoiMuon
  `;

  const result = await executeQuery(query, { maNguoiMuon });
  return result ? 1 : 0;
}

module.exports = {
  getAll,
  getById,
  searchByName,
  create,
  update,
  delete: delete_borrower
};
