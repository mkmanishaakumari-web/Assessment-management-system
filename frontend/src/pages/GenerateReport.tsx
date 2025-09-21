import { useState } from "react";
import axios from "axios";

interface Props {
  token: string;
}

interface ReportResponse {
  success: boolean;
  path: string;
}

export default function GenerateReport({ token }: Props) {
  const [sessionId, setSessionId] = useState("");
  const [result, setResult] = useState("");

  const handleGenerate = async () => {
    try {
      const res = await axios.post<ReportResponse>(
        "http://localhost:4000/generate-report",
        { session_id: sessionId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setResult(`Report generated at: ${res.data.path}`);
    } catch (err: any) {
      setResult(err.response?.data?.error || "Error generating report");
    }
  };

  return (
    <div>
      <h1>Generate Report</h1>
      <input
        placeholder="Enter session_id (e.g. session_001)"
        value={sessionId}
        onChange={(e) => setSessionId(e.target.value)}
      />
      <button onClick={handleGenerate}>Generate</button>
      {result && <p>{result}</p>}
    </div>
  );
}
