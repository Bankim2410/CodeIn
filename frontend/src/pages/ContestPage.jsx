import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Editor from '@monaco-editor/react';
import { useParams } from "react-router-dom";


const ContestPage = () => {
  const token = localStorage.getItem("token");

  const user = JSON.parse(
    decodeURIComponent(
      atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))
        .split("")
        .map(c => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    )
  );
  const { contestid } = useParams();
  const [problems, setProblems] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [code, setCode] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('python'); 
  const [languageId, setLanguageId] = useState(71);
  const [message, setMessage] = useState("");

  const currentProblem = problems[currentIndex];

  const languageMap = {
    c: 50,
    cpp: 54,
    python: 71,
    java: 62,
    javascript: 63
  };

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/contests/${contestid}/problems`);
        const problemList = res.data;

        const acceptedRes = await axios.get(`http://localhost:3000/api/contests/${contestid}/submissions/${user.id}`);
        const acceptedMap = {};

        acceptedRes.data.forEach(sub => {
          acceptedMap[sub.problemId] = {
            code: sub.code,
            languageId: sub.languageId
          };
        });

        const enhancedProblems = problemList.map(problem => {
          const accepted = acceptedMap[problem._id];
          return {
            ...problem,
            isAccepted: !!accepted,
            acceptedCode: accepted?.code || '',
            acceptedLangId: accepted?.languageId || null
          };
        });

        setProblems(enhancedProblems);
      } catch (err) {
        console.error('Failed to load problems or submissions:', err);
      }
    };

    fetchProblems();
  }, [contestid]);

  useEffect(() => {
    if (problems.length > 0) {
      const prob = problems[currentIndex];
      const saved = localStorage.getItem(`submittedCode_${prob._id}`);

      if (prob.isAccepted) {
        setCode(saved || prob.acceptedCode);

        if (prob.acceptedLangId) {
          setLanguageId(prob.acceptedLangId);
          const lang = Object.keys(languageMap).find(
            k => languageMap[k] === prob.acceptedLangId
          );
          if (lang) setSelectedLanguage(lang);
        }
      } else {
        setCode(saved || '');
      }
    }
  }, [currentIndex, problems]);

  const handleSubmit = async () => {
    if (!currentProblem) return;

    setLoading(true);
    setResults(null);

    try {
      const res = await axios.post('http://localhost:3000/api/submit', {
        problemId: currentProblem._id,
        userCode: code,
        languageId,
        userId: user._id?.$oid || user._id || user.id,
        contestId: contestid
      });

      setResults(res.data.results);

      if (res.data.verdict === 'Accepted') {
        setMessage("✅ Code Submitted Successfully");
        localStorage.setItem(`submittedCode_${currentProblem._id}`, code);
      } else {
        setMessage("❌ Submission Failed");
      }
    } catch (err) {
      console.error('Submission failed:', err);
      alert('Error in submission');
    } finally {
      setLoading(false);
    }
  };

  const nextProblem = () => {
    setResults(null);
    setMessage("");
    setCode('');
    setCurrentIndex((prev) => Math.min(prev + 1, problems.length - 1));
  };

  const prevProblem = () => {
    setResults(null);
    setMessage("");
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

          <div className="mb-2">
            <label className="block mb-1 font-semibold">Select Language:</label>
            <select
              className="p-2 border rounded"
              value={selectedLanguage}
              onChange={(e) => {
                const lang = e.target.value;
                setSelectedLanguage(lang);
                setLanguageId(languageMap[lang]);
              }}
            >
              <option value="c">C</option>
              <option value="cpp">C++</option>
              <option value="python">Python</option>
              <option value="java">Java</option>
              <option value="javascript">JavaScript</option>
            </select>
          </div>

          <div className="bg-gray-100 p-2 rounded shadow">
            <Editor
              height="300px"
              language={selectedLanguage}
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

          {message && (
            <div className="mt-2 text-lg font-medium text-green-600">
              {message}
            </div>
          )}

          <h2 className="text-2xl font-semibold flex items-center mt-4">
            {currentProblem.title}
            {currentProblem.isAccepted && <span className="ml-2 text-green-600 text-lg">✅ Accepted</span>}
          </h2>

          {results && results.length > 0 && (
            <div className={`p-3 rounded font-bold text-center ${results.every(r => r.passed) ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {results.every(r => r.passed) ? "✅ All Sample Test Cases Passed - Accepted!" : "❌ Some Test Cases Failed - Not Accepted"}
            </div>
          )}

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
