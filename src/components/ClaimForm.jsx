"use client";

import { useState } from "react";

export default function ClaimForm({ onSubmit }) {
  const [amount, setAmount] = useState("");
  const [proofHash, setProofHash] = useState("");

  return (
    <div className="card">
      <h3>Request Aid</h3>

      <input
        placeholder="ETH amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <input
        placeholder="IPFS Proof Hash"
        value={proofHash}
        onChange={(e) => setProofHash(e.target.value)}
      />

      <button onClick={() => onSubmit(amount, proofHash)}>
        Submit Claim
      </button>
    </div>
  );
}
