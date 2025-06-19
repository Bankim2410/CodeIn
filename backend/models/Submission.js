import mongoose from 'mongoose';

const submissionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  problemId: { type: mongoose.Schema.Types.ObjectId, ref: 'Problem', required: true },
  contestId: { type: mongoose.Schema.Types.ObjectId, ref: 'Contest', required: true },
  code: { type: String, required: true },
  languageId: { type: Number, required: true },
  verdict: { type: String, enum: ['Accepted', 'Wrong Answer'], required: true },
  results: { type: Array }, // to store test case outputs
  submittedAt: { type: Date, default: Date.now }
});

export const Submission = mongoose.model('Submission', submissionSchema);
