import mongoose from 'mongoose';

const problemSchema = new mongoose.Schema(
  {
    contest: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Contest',
      required: true,
    },
    title: { type: String, required: true },
    description: String,
    inputFormat: String,
    outputFormat: String,
    constraints: String,
    sampleInput: String,
    sampleOutput: String,
    hiddenTestCases: [String],  // Optional
    solutionCode: String,       // Optional (for evaluation later)
  },
  { timestamps: true }
);

export const Problem = mongoose.model('Problem', problemSchema);
