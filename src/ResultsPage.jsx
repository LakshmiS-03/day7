import { useContext } from "react";
import { VoteContext } from "./VoteContext";

export default function ResultsPage() {
  const { votes } = useContext(VoteContext);
  const leading = Object.keys(votes).reduce((a, b) => votes[a] > votes[b] ? a : b);

  return (
    <div>
      <h2>Results</h2>
      <p>A: {votes.A} | B: {votes.B} | C: {votes.C}</p>
      <h3>Leading Candidate: {leading}</h3>
    </div>
  );
}
