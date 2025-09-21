import { useState } from "react";
import Login from "./pages/Login";
import GenerateReport from "./pages/GenerateReport";

function App() {
  const [token, setToken] = useState<string | null>(null);

  return (
    <div>
      {!token ? (
        <Login onLogin={setToken} />
      ) : (
        <GenerateReport token={token} />
      )}
    </div>
  );
}

export default App;

