import express from 'express';
import { handleSubmission, last } from '../controllers/submissionController.js';

const router = express.Router();

router.post('/', handleSubmission);

router.get('/last', last);


export default router;
