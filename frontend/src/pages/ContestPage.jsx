import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Editor from '@monaco-editor/react';

const usr ={"_id":{"$oid":"684cebf255a1124d4c534da7"},"name":"Chittaranjan","email":"c@gmail.com","password":"$2b$10$tLlZUulPwZv.z8.l7Udy3uUsHC7E9YCzoMzKlorMnJ8e3S.kRK4U6","role":"participant","createdAt":{"$date":{"$numberLong":"1749871602766"}},"updatedAt":{"$date":{"$numberLong":"1749871602766"}},"__v":{"$numberInt":"0"}};

const ContestPage = ({ contestId = "6847d6e024561ce8820badb9", user =usr}) => {
  const [problems, setProblems] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [code, setCode] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const currentProblem = problems[currentIndex];

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/contests/${contestId}/problems`);
        setProblems(res.data);
        console.log('Problems loaded:', res.data);
      } catch (err) {
        console.error('Failed to load problems:', err);
      }
    };

    fetchProblems();
  }, [contestId]);

  const handleSubmit = async () => {
    if (!currentProblem) return;

    setLoading(true);
    setResults(null);

    try {
      const res = await axios.post('http://localhost:3000/api/submit', {
        problemId: currentProblem._id,
        userCode: code,
        languageId: currentProblem.languageId,
        userId: user._id, // optionally pass for submission tracking
      });

      console.log('Submission response:', res.data);

      setResults(res.data.results);
    } catch (err) {
      console.error('Submission failed:', err);
      alert('Error in submission');
    } finally {
      setLoading(false);
    }
  };

  const nextProblem = () => {
    setResults(null);
    setCode('');
    setCurrentIndex((prev) => Math.min(prev + 1, problems.length - 1));
  };

  const prevProblem = () => {
    setResults(null);
    setCode('');
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div className="p-4 space-y-4">
      {currentProblem ? (
        <>
          <div className="bg-white p-4 shadow rounded">
            <h2 className="text-2xl font-semibold">{currentProblem.title}</h2>
            <p className="mt-2 whitespace-pre-wrap">{currentProblem.description}</p>
            <h4 className="mt-2 font-semibold">Input Format</h4>
            <p>{currentProblem.inputFormat}</p>
            <h4 className="mt-2 font-semibold">Output Format</h4>
            <p>{currentProblem.outputFormat}</p>
            <h4 className="mt-2 font-semibold">Constraints</h4>
            <p>{currentProblem.constraints}</p>
            <h4 className="mt-2 font-semibold">Sample Input/Output</h4>
            <pre>Input: {currentProblem.sampleInput}</pre>
            <pre>Output: {currentProblem.sampleOutput}</pre>
          </div>

          <div className="bg-gray-100 p-2 rounded shadow">
            <Editor
              height="300px"
              language="python"
              value={code}
              onChange={(value) => setCode(value)}
              theme="vs-dark"
            />
          </div>

          <button
            onClick={handleSubmit}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            disabled={loading}
          >
            {loading ? 'Submitting...' : 'Submit Code'}
          </button>

          {results && (
            <div className="mt-4 bg-green-50 p-3 rounded shadow">
              <h3 className="font-semibold">Test Case Results</h3>
              {results.map((r, idx) => (
                <div key={idx} className="mt-2">
                  <p><strong>Input:</strong> {r.input}</p>
                  <p><strong>Expected:</strong> {r.expectedOutput}</p>
                  <p><strong>Output:</strong> {r.actualOutput}</p>
                  <p className={r.passed ? "text-green-600" : "text-red-600"}>
                    Result: {r.passed ? "Passed ✅" : "Failed ❌"}
                  </p>
                  <hr className="my-2" />
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-between mt-6">
            <button
              onClick={prevProblem}
              disabled={currentIndex === 0}
              className="bg-gray-400 text-white px-3 py-1 rounded disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={nextProblem}
              disabled={currentIndex === problems.length - 1}
              className="bg-gray-700 text-white px-3 py-1 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </>
      ) : (
        <p>Loading problems...</p>
      )}
    </div>
  );
};

export default ContestPage;
