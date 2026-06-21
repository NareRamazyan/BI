const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const dataController = require('../controllers/dataController');
const historyController = require('../controllers/historyController');
const chatController = require('../controllers/chatController');
const authMiddleware = require('../middleware/authMiddleware');
const { registerValidation } = require('../middleware/authValidation');

router.post('/register', registerValidation, authController.register);
router.post('/login', authController.login);
router.post('/verify-otp', authController.verifyOTP);

router.get('/profile', authMiddleware, authController.getProfile);
router.put('/profile', authMiddleware, authController.updateProfile);

router.post('/chat', chatController.chat);

router.post('/save-data', authMiddleware, dataController.saveData);
router.get('/data', authMiddleware, dataController.getData);

router.post('/history', authMiddleware, historyController.uploadFile);
router.get('/history', authMiddleware, historyController.getHistory);
router.delete('/history/:id', authMiddleware, historyController.removeHistory);

module.exports = router;