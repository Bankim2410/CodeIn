import axios from 'axios';
import { Problem } from '../models/Problem.js';
import { Submission } from '../models/Submission.js';

const JUDGE0_URL = 'https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=false&wait=true';
const JUDGE0_HEADERS = {
  'content-type': 'application/json',
  'X-RapidAPI-Key': '6c69de7637msh8efb2a2e1abd0a9p1475d5jsn5972db43b3d2',
  'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
};

export const handleSubmission = async (req, res) => {
  const { problemId, userCode, languageId, userId, contestId } = req.body;

  try {
    const problem = await Problem.findById(problemId);
    if (!problem) return res.status(404).json({ error: 'Problem not found' });

    const testCases = problem.testCases;
    const results = [];

    for (const test of testCases) {
      const payload = {
        source_code: userCode,
        language_id: languageId,
        stdin: test.input,
        expected_output: test.expectedOutput,
      };

      const judgeRes = await axios.post(JUDGE0_URL, payload, { headers: JUDGE0_HEADERS });
      const result = judgeRes.data;

      results.push({
        input: test.input,
        expectedOutput: test.expectedOutput,
        actualOutput: result.stdout?.trim() || '',
        compileOutput: result.compile_output,
        stderr: result.stderr,
        passed: result.status.id === 3 && result.stdout?.trim() === test.expectedOutput.trim(),
        status: result.status,
      });
    }

    const allPassed = results.every(r => r.passed);
    const verdict = allPassed ? 'Accepted' : 'Wrong Answer';

    await Submission.create({
      userId,
      problemId,
      contestId,
      code: userCode,
      languageId,
      verdict,
      results,
    });

    return res.json({ results, verdict });

  } catch (error) {
    console.error('Submission Error:', error.message);
    res.status(500).json({ error: 'Submission failed' });
  }
};

export const last = async (req, res) => {
  const { userId, problemId } = req.query;

  try {
    const last = await Submission.findOne({ userId, problemId })
      .sort({ createdAt: -1 }); // Get the most recent one

    if (!last) return res.json(null);

    return res.json(last);
  } catch (err) {
    console.error('Error fetching last submission:', err);
    return res.status(500).json({ error: 'Failed to fetch submission' });
  }
};
