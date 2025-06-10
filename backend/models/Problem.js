import mongoose from 'mongoose';

const testCaseSchema = new mongoose.Schema({
  input: { type: String, required: true },
  expectedOutput: { type: String, required: true },
  isSample: { type: Boolean, default: false } // marks sample vs hidden
});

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
    solutionCode: String, // optional but useful
    testCases: [testCaseSchema], // for Judge0 evaluation
    languageId: { type: Number, required: true }, // Judge0 language
  },
  { timestamps: true }
);

export const Problem = mongoose.model('Problem', problemSchema);
