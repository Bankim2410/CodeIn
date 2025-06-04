import axios from 'axios';
import { Problem } from '../models/Problem.js';
import { Submission } from '../models/Submission.js';

const JUDGE0_URL = 'https://127.0.0.1/submissions'; // Or self-hosted URL
const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY;

const languageMapping = {
  cpp: 54, // C++ (GCC)
  python: 71, // Python 3
  // Add more as needed
};

export const submitSolution = async (req, res) => {
  const { problemId } = req.params;
  const { code, language } = req.body;
  const userId = req.user.id;

  try {
    const problem = await Problem.findById(problemId);
    if (!problem) return res.status(404).json({ message: 'Problem not found' });

    const response = await axios.post(
      JUDGE0_URL + '?base64_encoded=false&wait=true',
      {
        source_code: code,
        language_id: languageMapping[language],
        stdin: problem.sampleInput,
        expected_output: problem.sampleOutput,
      },
      {
        headers: {
          'X-RapidAPI-Key': RAPIDAPI_KEY,
          'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com',
          'Content-Type': 'application/json',
        },
      }
    );

    const { stdout, status, time } = response.data;

    const submission = await Submission.create({
      user: userId,
      problem: problemId,
      code,
      language,
      status: status.description,
      output: stdout,
      expectedOutput: problem.sampleOutput,
      runtime: time,
    });

    res.status(201).json({ submission });
  } catch (err) {
    res.status(500).json({ message: 'Error during submission', error: err.message });
  }
};
