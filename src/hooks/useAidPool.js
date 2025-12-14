
"use client";

import { useEffect, useState } from "react";
import { ethers } from "ethers";
import AidPoolABI from "../abi/AidPool.json";

const CONTRACT_ADDRESS = "0xABC123...";


export default function useAidPool() {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [contract, setContract] = useState(null);

  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState("0");
  const [claims, setClaims] = useState([]);

  useEffect(() => {
    if (window.ethereum) {
      const p = new ethers.BrowserProvider(window.ethereum);
      setProvider(p);
    }
  }, []);

  const connectWallet = async () => {
    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    const s = await provider.getSigner();
    const c = new ethers.Contract(CONTRACT_ADDRESS, AidPoolABI, s);

    setSigner(s);
    setContract(c);
    setAccount(accounts[0]);

    fetchBalance(c);
    fetchClaims(c);
  };

  const fetchBalance = async (c = contract) => {
    if (!c) return;
    const bal = await c.getPoolBalance();
    setBalance(ethers.formatEther(bal));
  };

  const fetchClaims = async (c = contract) => {
    if (!c) return;
    const data = await c.getAllClaims();
    setClaims(data);
  };

  const depositFunds = async (amount) => {
    const tx = await contract.deposit({
      value: ethers.parseEther(amount),
    });
    await tx.wait();
    fetchBalance();
  };

  const submitClaim = async (amount, proofHash) => {
    const tx = await contract.submitClaim(
      ethers.parseEther(amount),
      proofHash
    );
    await tx.wait();
    fetchClaims();
  };

  const approveClaim = async (claimId) => {
    const tx = await contract.approveClaim(claimId);
    await tx.wait();
    fetchClaims();
  };

  return {
    connectWallet,
    account,
    balance,
    claims,
    depositFunds,
    submitClaim,
    approveClaim,
  };
}
