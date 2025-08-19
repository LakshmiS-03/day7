import { createContext, useState } from "react";

export const VoteContext = createContext();

export function VoteProvider({ children }) {
  const [votes, setVotes] = useState({ A: 0, B: 0, C: 0 });

  const vote = (candidate) => {
    setVotes((prev) => ({ ...prev, [candidate]: prev[candidate] + 1 }));
  };

  return (
    <VoteContext.Provider value={{ votes, vote }}>
      {children}
    </VoteContext.Provider>
  );
}
