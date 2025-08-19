import { useContext } from "react";
import { VoteContext } from "./VoteContext";

export default function VotingPage() {
  const { votes, vote } = useContext(VoteContext);

  return (
    <div>
      <h2>Voting Page</h2>
      <button onClick={() => vote("A")}>Vote Candidate A</button>
      <button onClick={() => vote("B")}>Vote Candidate B</button>
      <button onClick={() => vote("C")}>Vote Candidate C</button>

      <p>A: {votes.A} | B: {votes.B} | C: {votes.C}</p>
    </div>
  );
}
