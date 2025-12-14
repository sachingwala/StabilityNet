"use client";

import React, { useEffect, useState } from "react";

const SUPPORTED_CHAIN_ID = "0x5"; // Goerli (example)

export default function WalletConnect({ onConnect }) {
  const [account, setAccount] = useState(null);
  const [wrongNetwork, setWrongNetwork] = useState(false);

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on("accountsChanged", (accounts) => {
        setAccount(accounts[0]);
      });

      window.ethereum.on("chainChanged", checkNetwork);
    }
  }, []);

  const checkNetwork = async () => {
    const chainId = await window.ethereum.request({
      method: "eth_chainId",
    });

    setWrongNetwork(chainId !== SUPPORTED_CHAIN_ID);
  };

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert("MetaMask not installed");
      return;
    }

    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    setAccount(accounts[0]);
    await checkNetwork();
    onConnect(); // trigger hook connection
  };

  return (
    <div className="card">
      <h3>Wallet</h3>

      {!account && (
        <button onClick={connectWallet}>
          Connect MetaMask
        </button>
      )}

      {account && (
        <>
          <p>
            Connected: {account.slice(0, 6)}...{account.slice(-4)}
          </p>

          {wrongNetwork && (
            <p style={{ color: "red" }}>
              Wrong Network – Switch to Goerli
            </p>
          )}
        </>
      )}
    </div>
  );
}
