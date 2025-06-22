import express from 'express';
import {
  createContest,
  addProblem,
  getAllContests,
  getProblemsByContest,
  createProblem,
  getSubmissionsForContestByUser
} from '../controllers/contestController.js';
import { protect, authorize } from '../middlewares/authMiddleware.js';
import { getContestLeaderboard } from '../controllers/leaderboardController.js';

const router = express.Router();

router.post('/create', createContest);
router.post('/:contestId/problems', protect, authorize('organizer'), addProblem);

router.get('/', protect, getAllContests);
router.get('/:contestId/problems', getProblemsByContest);

router.post('/problems/create',createProblem);
router.get('/all-contests', getAllContests);

router.get('/:contestId/submissions/:userId', getSubmissionsForContestByUser);


router.get('/:contestId/leaderboard', getContestLeaderboard);


export default router;
