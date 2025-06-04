import mongoose from 'mongoose';

const submissionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    problem: { type: mongoose.Schema.Types.ObjectId, ref: 'Problem', required: true },
    code: String,
    language: String, // e.g., 'cpp', 'python'
    status: String,   // Accepted, Wrong Answer, Compilation Error
    output: String,
    expectedOutput: String,
    runtime: Number,
  },
  { timestamps: true }
);

export const Submission = mongoose.model('Submission', submissionSchema);
