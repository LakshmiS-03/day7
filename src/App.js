import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import VotingPage from "./VotingPage";
import ResultsPage from "./ResultsPage";
import { VoteProvider } from "./VoteContext";

export default function App() {
  return (
    <VoteProvider>
      <Router>
        <nav>
          <Link to="/">Voting</Link> | <Link to="/results">Results</Link>
        </nav>
        <Routes>
          <Route path="/" element={<VotingPage />} />
          <Route path="/results" element={<ResultsPage />} />
        </Routes>
      </Router>
    </VoteProvider>
  );
}
