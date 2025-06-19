import mongoose from "mongoose";
import { Problem } from "../models/Problem.js";
import connectDB from "../config/db.js";
import dotenv from "dotenv";

dotenv.config();

const seedProblems = async () => {
    await connectDB();

  const problems = [
    {
      contest: "684f854af51891b913ca7bd2", // Replace with a valid Contest _id from your DB
      title: "Sum of Two Numbers",
      description: "Given two integers A and B, print their sum.",
      inputFormat: "Two integers A and B separated by space.",
      outputFormat: "Single integer representing the sum.",
      constraints: "1 <= A, B <= 1000",
      sampleInput: "3 4",
      sampleOutput: "7",
      languageId: 50, // C
      testCases: [
        { input: "3 4", expectedOutput: "7", isSample: true },
        { input: "10 20", expectedOutput: "30", isSample: false },
      ],
    },
    {
      contest: "684f854af51891b913ca7bd2",
      title: "Maximum of Three Numbers",
      description: "Given three integers, print the maximum.",
      inputFormat: "Three integers A B C",
      outputFormat: "Maximum of the three numbers.",
      constraints: "1 <= A, B, C <= 10000",
      sampleInput: "1 5 2",
      sampleOutput: "5",
      languageId: 54, // C++
      testCases: [
        { input: "1 5 2", expectedOutput: "5", isSample: true },
        { input: "99 23 56", expectedOutput: "99", isSample: false },
      ],
    },
  ];

  await Problem.deleteMany({});
  await Problem.insertMany(problems);

  console.log("✅ Problems seeded successfully");
  mongoose.connection.close();
};

seedProblems().catch((err) => {
  console.error("❌ Problem seeding failed:", err);
  mongoose.connection.close();
});
