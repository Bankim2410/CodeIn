import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';

const Leaderboard = () => {
  const { contestid } = useParams();
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/contests/${contestid}/leaderboard`);
        setLeaderboard(res.data);
      } catch (err) {
        console.error('Failed to fetch leaderboard:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, [contestid]);

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-6">
      <h1 className="text-3xl font-bold text-center">🏆 Contest Leaderboard</h1>

      <Card>
        <CardContent className="p-4">
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-12 w-full rounded-lg" />
              ))}
            </div>
          ) : leaderboard.length === 0 ? (
            <p className="text-center text-gray-500">No submissions yet.</p>
          ) : (
            <ScrollArea className="max-h-[500px]">
              <div className="space-y-3">
                {leaderboard.map((user, index) => (
                  <div
                    key={user.userId}
                    className="flex items-center justify-between border rounded-lg p-3 hover:bg-gray-100 transition-all"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="font-bold text-xl w-8 text-center">
                        {index + 1}
                      </div>
                      <div>
                        <div className="font-medium">{user.username}</div>
                        <div className="text-sm text-gray-500">
                          ID: {user.userId.slice(0, 6)}...
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <Badge variant="secondary">
                        Solved: {user.problemsSolved}
                      </Badge>
                      <Badge variant="outline">
                        Time: {user.totalTime}s
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Leaderboard;
