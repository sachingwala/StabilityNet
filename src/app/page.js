"use client";

import useAidPool from "../hooks/useAidPool";
import WalletConnect from "../components/WalletConnect";
import SponsorPanel from "../components/SponsorPanel";
import ClaimForm from "../components/ClaimForm";
import ValidatorPanel from "../components/ValidatorPanel";
import StatsPanel from "../components/StatsPanel";

export default function Home() {
  const aidPool = useAidPool();

  return (
    <>
      <div className="container">

      
      <WalletConnect
        account={aidPool.account}
        onConnect={aidPool.connectWallet}
      />
      <StatsPanel balance={aidPool.balance} claims={aidPool.claims} />
      <SponsorPanel
        balance={aidPool.balance}
        onDeposit={aidPool.depositFunds}
      />
      <ClaimForm onSubmit={aidPool.submitClaim} />
      <ValidatorPanel
        claims={aidPool.claims}
        onApprove={aidPool.approveClaim}
      />
      </div>
    </>
  );
}
