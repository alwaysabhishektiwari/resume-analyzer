import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const [result, setResult] = useState<any>(null);

  const analyzeResume = async () => {
    if (!file) {
      alert("Please select a PDF.");
      return;
    }

    const formData = new FormData();

    formData.append("resume", file);
    formData.append("jobDescription", jobDescription);

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log(response.data);

      setResult(response.data);
    } catch (err: any) {
      console.error(err);

      alert(
        err?.response?.data?.message ||
          "Something went wrong. Check backend terminal."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "30px auto",
        padding: "20px",
      }}
    >
      <h1>AI Resume Skill Analyzer</h1>

      <br />

      <input
        type="file"
        accept=".pdf"
        onChange={(e) => {
          if (e.target.files) {
            setFile(e.target.files[0]);
          }
        }}
      />

      <br />
      <br />

      <textarea
        rows={8}
        style={{ width: "100%" }}
        placeholder="Paste Job Description..."
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
      />

      <br />
      <br />

      <button onClick={analyzeResume}>
        {loading ? "Analyzing..." : "Analyze Resume"}
      </button>

      <br />
      <br />

      {result && (
        <>
          <h2>Resume Skills</h2>
          <pre>{JSON.stringify(result.resumeSkills, null, 2)}</pre>

          <h2>JD Skills</h2>
          <pre>{JSON.stringify(result.jdSkills, null, 2)}</pre>

          <h2>Matched Skills</h2>
          <pre>{JSON.stringify(result.matchedSkills, null, 2)}</pre>

          <h2>Missing Skills</h2>
          <pre>{JSON.stringify(result.missingSkills, null, 2)}</pre>

          <h2>Match Percentage</h2>
          <h1>{result.matchPercentage}%</h1>

          <h2>Verdict</h2>
          <h1>{result.verdict}</h1>

          <h2>Reasons</h2>

          <ul>
            {result.reasons.map((r: string, i: number) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default App;