import { useState } from "react";
import axios from "axios";

interface Props {
  onLogin: (token: string) => void;
}

export default function Login({ onLogin }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"login" | "signup">("login");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = `http://localhost:4000/auth/${mode}`;
      if (mode === "login") {
        const res = await axios.post<{ token: string }>(url, { email, password });
        onLogin(res.data.token);
      } else {
        const res = await axios.post<{ success: boolean }>(url, { email, password });
        if (res.data.success) {
          alert("Signup successful. Please login now.");
          setMode("login");
        }
      }
    } catch (err: any) {
      alert(err.response?.data?.error || "Error occurred");
    }
  };

  return (
    <div>
      <h1>{mode === "login" ? "Login" : "Signup"}</h1>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">{mode === "login" ? "Login" : "Signup"}</button>
      </form>
      <button onClick={() => setMode(mode === "login" ? "signup" : "login")}>
        Switch to {mode === "login" ? "Signup" : "Login"}
      </button>
    </div>
  );
}


