import express from 'express';
import {
  createContest,
  addProblem,
  getAllContests,
  getProblemsByContest,
} from '../controllers/contestController.js';
import { protect, authorize } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/create', protect, authorize('organizer'), createContest);
router.post('/:contestId/problems', protect, authorize('organizer'), addProblem);

router.get('/', protect, getAllContests);
router.get('/:contestId/problems', protect, getProblemsByContest);

export default router;
