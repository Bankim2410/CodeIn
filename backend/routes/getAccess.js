import express from 'express';
import { organizerStatus, requestSend } from '../controllers/getAccessController.js';
import { verifyToken } from '../middlewares/authMiddleware.js';
const router = express.Router();

router.get('/organizer-status/:organizerId', organizerStatus);
router.post('/request', verifyToken, requestSend);

export default router;