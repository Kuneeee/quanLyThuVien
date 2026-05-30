const express = require('express');
const router = express.Router();
const controller = require('../controllers/nguoiMuonSachController');

/**
 * Routes for NguoiMuonSach (Book Borrower) CRUD operations
 * Base path: /api/borrowers
 */

// READ - Get all borrowers
router.get('/', controller.getAllBorrowers);

// READ - Get borrower by ID
router.get('/:id', controller.getBorrowerById);

// READ - Search borrowers by name
router.get('/search/name', controller.searchBorrowers);

// CREATE - Add new borrower
router.post('/', controller.createBorrower);

// UPDATE - Update borrower information
router.put('/:id', controller.updateBorrower);

// DELETE - Delete borrower
router.delete('/:id', controller.deleteBorrower);

module.exports = router;
