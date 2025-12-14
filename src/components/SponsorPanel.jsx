"use client";
import { useState } from "react";

export default function SponsorPanel({ onDeposit, balance }) {
  const [amount, setAmount] = useState("");

  return (
    <div className="card">
      <h3>Sponsor Pool</h3>
      <p>Pool Balance: {balance} ETH</p>

      <input
        placeholder="ETH amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={() => onDeposit(amount)}>
        Deposit Funds
      </button>
    </div>
  );
}
