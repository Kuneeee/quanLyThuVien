const NguoiMuonSach = require('../models/NguoiMuonSach');

/**
 * Controller for NguoiMuonSach (Book Borrower) operations
 */

/**
 * GET all borrowers
 */
async function getAllBorrowers(req, res) {
  try {
    const borrowers = await NguoiMuonSach.getAll();
    res.status(200).json({
      success: true,
      data: borrowers,
      message: 'Retrieved all borrowers successfully'
    });
  } catch (err) {
    console.error('Error in getAllBorrowers:', err.message);
    res.status(500).json({
      success: false,
      message: 'Error retrieving borrowers',
      error: err.message
    });
  }
}

/**
 * GET borrower by ID
 */
async function getBorrowerById(req, res) {
  try {
    const { id } = req.params;
    
    if (!id) {
      return res.status(400).json({
        success: false,
        message: 'Borrower ID is required'
      });
    }

    const borrower = await NguoiMuonSach.getById(id);
    
    if (!borrower) {
      return res.status(404).json({
        success: false,
        message: 'Borrower not found'
      });
    }

    res.status(200).json({
      success: true,
      data: borrower,
      message: 'Borrower retrieved successfully'
    });
  } catch (err) {
    console.error('Error in getBorrowerById:', err.message);
    res.status(500).json({
      success: false,
      message: 'Error retrieving borrower',
      error: err.message
    });
  }
}

/**
 * SEARCH borrowers by name
 */
async function searchBorrowers(req, res) {
  try {
    const { name } = req.query;
    
    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Search name is required'
      });
    }

    const borrowers = await NguoiMuonSach.searchByName(name);
    res.status(200).json({
      success: true,
      data: borrowers,
      message: `Found ${borrowers.length} borrower(s)`
    });
  } catch (err) {
    console.error('Error in searchBorrowers:', err.message);
    res.status(500).json({
      success: false,
      message: 'Error searching borrowers',
      error: err.message
    });
  }
}

/**
 * CREATE new borrower
 */
async function createBorrower(req, res) {
  try {
    const { tenNguoiMuon, email, dienThoai, diaChi, ngaySinh, gioiTinh } = req.body;

    // Validate required fields
    if (!tenNguoiMuon) {
      return res.status(400).json({
        success: false,
        message: 'Borrower name is required'
      });
    }

    const maNguoiMuon = await NguoiMuonSach.create({
      tenNguoiMuon,
      email,
      dienThoai,
      diaChi,
      ngaySinh,
      gioiTinh
    });

    if (!maNguoiMuon) {
      return res.status(400).json({
        success: false,
        message: 'Failed to create borrower'
      });
    }

    res.status(201).json({
      success: true,
      data: { maNguoiMuon },
      message: 'Borrower created successfully'
    });
  } catch (err) {
    console.error('Error in createBorrower:', err.message);
    res.status(500).json({
      success: false,
      message: 'Error creating borrower',
      error: err.message
    });
  }
}

/**
 * UPDATE borrower
 */
async function updateBorrower(req, res) {
  try {
    const { id } = req.params;
    const { tenNguoiMuon, email, dienThoai, diaChi, ngaySinh, gioiTinh } = req.body;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: 'Borrower ID is required'
      });
    }

    // Check if borrower exists
    const existingBorrower = await NguoiMuonSach.getById(id);
    if (!existingBorrower) {
      return res.status(404).json({
        success: false,
        message: 'Borrower not found'
      });
    }

    const rowsAffected = await NguoiMuonSach.update(id, {
      tenNguoiMuon: tenNguoiMuon || existingBorrower.TenNguoiMuon,
      email: email !== undefined ? email : existingBorrower.Email,
      dienThoai: dienThoai !== undefined ? dienThoai : existingBorrower.DienThoai,
      diaChi: diaChi !== undefined ? diaChi : existingBorrower.DiaChi,
      ngaySinh: ngaySinh !== undefined ? ngaySinh : existingBorrower.NgaySinh,
      gioiTinh: gioiTinh !== undefined ? gioiTinh : existingBorrower.GioiTinh
    });

    res.status(200).json({
      success: true,
      data: { rowsAffected },
      message: 'Borrower updated successfully'
    });
  } catch (err) {
    console.error('Error in updateBorrower:', err.message);
    res.status(500).json({
      success: false,
      message: 'Error updating borrower',
      error: err.message
    });
  }
}

/**
 * DELETE borrower
 */
async function deleteBorrower(req, res) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: 'Borrower ID is required'
      });
    }

    // Check if borrower exists
    const borrower = await NguoiMuonSach.getById(id);
    if (!borrower) {
      return res.status(404).json({
        success: false,
        message: 'Borrower not found'
      });
    }

    await NguoiMuonSach.delete(id);

    res.status(200).json({
      success: true,
      message: 'Borrower deleted successfully'
    });
  } catch (err) {
    console.error('Error in deleteBorrower:', err.message);
    res.status(500).json({
      success: false,
      message: 'Error deleting borrower',
      error: err.message
    });
  }
}

module.exports = {
  getAllBorrowers,
  getBorrowerById,
  searchBorrowers,
  createBorrower,
  updateBorrower,
  deleteBorrower
};
