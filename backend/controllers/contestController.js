import { Contest } from '../models/Contest.js';
import { Problem } from '../models/Problem.js';
import { Submission } from '../models/Submission.js';

export const createContest = async (req, res) => {
  try {
    const { title, description, startTime, endTime, organizer } = req.body;
    const contest = await Contest.create({
      title,
      description,
      startTime,
      endTime,
      organizer,// Assuming req.user is populated by auth middleware
    });
    console.log('Contest created:', contest);
    res.status(201).json(contest);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create contest' });
  }
};

export const addProblem = async (req, res) => {
  try {
    const { contestId } = req.params;
    const problem = await Problem.create({
      ...req.body,
      contest: contestId,
    });
    res.status(201).json(problem);
  } catch (err) {
    res.status(500).json({ message: 'Failed to add problem' });
  }
};

export const getAllContests = async (req, res) => {
  try {
    const contests = await Contest.find().populate('organizer', 'name');
    res.status(200).json(contests);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch contests' });
  }
};

export const getProblemsByContest = async (req, res) => {
  try {
    const { contestId } = req.params;
    const problems = await Problem.find({ contest: contestId });
    res.status(200).json(problems);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch problems' });
  }
};

export const createProblem = async (req, res) => {
  try {
        const problem = new Problem(req.body);
    await problem.save();
    res.status(201).json(problem);
  } catch (err) {
    console.error("Error saving problem:", err);
    res.status(500).json({ message: "Problem creation failed" });
  }
};

export const getSubmissionsForContestByUser = async (req, res) => {
  const { contestId, userId } = req.params;

  try {
    const submissions = await Submission.find({ contestId, userId })
      .populate('problemId', 'title') // Optional: shows problem titles
      .sort({ submittedAt: -1 });

    res.status(200).json(submissions);
  } catch (err) {
    console.error('Error fetching submissions:', err);
    res.status(500).json({ error: 'Failed to fetch submissions' });
  }
};
