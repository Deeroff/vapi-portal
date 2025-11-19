const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const multer = require('multer');

// Configure multer for memory storage
const upload = multer({ storage: multer.memoryStorage() });

router.get('/dashboard', adminController.getDashboardStats);
router.get('/phones', adminController.getPhones);
router.post('/phones', adminController.provisionPhone);
router.post('/upload-kb', upload.single('file'), adminController.uploadKnowledgeBase);
router.post('/agent', adminController.createAgent);

module.exports = router;
