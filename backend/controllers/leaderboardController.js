// controllers/leaderboardController.js
import { Submission } from '../models/Submission.js';
import { User } from '../models/User.js';

export const getContestLeaderboard = async (req, res) => {
  const { contestId } = req.params;

  try {
    const submissions = await Submission.find({ contestId, verdict: 'Accepted' });

    const userStats = {}; // userId -> { problems: { problemId: time }, totalTime }

    submissions.forEach(sub => {
      const key = sub.userId.toString();
      const time = new Date(sub.createdAt).getTime();

      if (!userStats[key]) {
        userStats[key] = {
          problems: {},
          totalTime: 0,
        };
      }

      if (!userStats[key].problems[sub.problemId]) {
        userStats[key].problems[sub.problemId] = time;
      }
    });

    const leaderboard = await Promise.all(
      Object.entries(userStats).map(async ([userId, data]) => {
        const user = await User.findById(userId);
        const times = Object.values(data.problems);
        const contestStart = Math.min(...times); // replace with actual contest.startTime if needed
        const totalTime = times.reduce((sum, t) => sum + (t - contestStart), 0);

        return {
          userId,
          username: user?.username || 'Unknown',
          problemsSolved: Object.keys(data.problems).length,
          totalTime: Math.floor(totalTime / 1000),
        };
      })
    );

    leaderboard.sort((a, b) => {
      if (b.problemsSolved !== a.problemsSolved) {
        return b.problemsSolved - a.problemsSolved;
      }
      return a.totalTime - b.totalTime;
    });

    res.json(leaderboard);
  } catch (err) {
    console.error('Leaderboard error:', err);
    res.status(500).json({ error: 'Leaderboard fetch failed' });
  }
};
