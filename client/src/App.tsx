import { useState } from "react";
import TeamPage from "./components/TeamPage";
import StatusPage from "./components/StatusPage";


export default function App() {
  const [page, setPage] = useState("team");
  return (
    <main>
      <header>
        <h1>PaperTrail</h1>
        <button onClick={() => setPage("team")}>Team</button>
        <button onClick={() => setPage("status")}>Customer status</button>
      </header>
      {page === "team" ? <TeamPage /> : <StatusPage />}
    </main>
  );
}