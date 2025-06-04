import express from 'express';
import { submitSolution } from '../controllers/submissionController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/:problemId', protect, submitSolution);

export default router;
