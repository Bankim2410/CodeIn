import { useState } from "react";
import { useParams } from "react-router-dom"; // To get contestId from URL

function parseJwt(token) {
  try {
    const base64Payload = token.split('.')[1];
    const decodedPayload = atob(base64Payload);
    return JSON.parse(decodedPayload);
  } catch (err) {
    console.error("Invalid token", err);
    return null;
  }
}

export default function AddProblem() {
  const { contestId } = useParams(); // URL should contain /add-problem/:contestId

  const [form, setForm] = useState({
    title: "",
    description: "",
    inputFormat: "",
    outputFormat: "",
    constraints: "",
    sampleInput: "",
    sampleOutput: "",
    solutionCode: "",
    languageId: 54, // C++ default Judge0 ID
  });

  const [testCases, setTestCases] = useState([
    { input: "", expectedOutput: "", isSample: true },
  ]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleTestCaseChange = (index, field, value) => {
    const updated = [...testCases];
    updated[index][field] = value;
    setTestCases(updated);
  };

  const addTestCase = () => {
    setTestCases([...testCases, { input: "", expectedOutput: "", isSample: false }]);
  };

  const removeTestCase = (index) => {
    const updated = [...testCases];
    updated.splice(index, 1);
    setTestCases(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const user = parseJwt(token);

    try {
      const res = await fetch("http://localhost:3000/api/contests/problems/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...form,
          contest: contestId,
          testCases,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      alert("Problem Created!");
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow mt-10">
      <h2 className="text-2xl font-bold mb-4">Add Problem to Contest</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="title" value={form.title} onChange={handleChange} placeholder="Problem Title" className="w-full border p-2 rounded" />
        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" className="w-full border p-2 rounded" />
        <input type="text" name="inputFormat" value={form.inputFormat} onChange={handleChange} placeholder="Input Format" className="w-full border p-2 rounded" />
        <input type="text" name="outputFormat" value={form.outputFormat} onChange={handleChange} placeholder="Output Format" className="w-full border p-2 rounded" />
        <input type="text" name="constraints" value={form.constraints} onChange={handleChange} placeholder="Constraints" className="w-full border p-2 rounded" />
        <input type="text" name="sampleInput" value={form.sampleInput} onChange={handleChange} placeholder="Sample Input" className="w-full border p-2 rounded" />
        <input type="text" name="sampleOutput" value={form.sampleOutput} onChange={handleChange} placeholder="Sample Output" className="w-full border p-2 rounded" />
        <textarea name="solutionCode" value={form.solutionCode} onChange={handleChange} placeholder="Solution Code (optional)" className="w-full border p-2 rounded" />
        <input type="number" name="languageId" value={form.languageId} onChange={handleChange} placeholder="Judge0 Language ID" className="w-full border p-2 rounded" />

        <h3 className="text-lg font-semibold mt-6">Test Cases</h3>
        {testCases.map((tc, idx) => (
          <div key={idx} className="border p-3 rounded space-y-2 mb-4">
            <input type="text" value={tc.input} onChange={(e) => handleTestCaseChange(idx, "input", e.target.value)} placeholder="Input" className="w-full border p-2 rounded" />
            <input type="text" value={tc.expectedOutput} onChange={(e) => handleTestCaseChange(idx, "expectedOutput", e.target.value)} placeholder="Expected Output" className="w-full border p-2 rounded" />
            <label className="flex items-center space-x-2">
              <input type="checkbox" checked={tc.isSample} onChange={(e) => handleTestCaseChange(idx, "isSample", e.target.checked)} />
              <span>Is Sample?</span>
            </label>
            {testCases.length > 1 && (
              <button type="button" onClick={() => removeTestCase(idx)} className="text-red-500">Remove</button>
            )}
          </div>
        ))}
        <button type="button" onClick={addTestCase} className="bg-gray-300 px-3 py-1 rounded">Add Another Test Case</button>

        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded mt-4">Submit Problem</button>
      </form>
    </div>
  );
}
