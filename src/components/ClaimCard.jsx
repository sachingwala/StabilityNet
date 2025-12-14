export default function ClaimCard({ claim, index, onApprove }) {
  return (
    <div className="claim-card">
      <p><strong>Claimant:</strong> {claim.claimant}</p>
      <p><strong>Amount:</strong> {claim.amount.toString()}</p>
      <p><strong>Approvals:</strong> {claim.approvals.toString()}</p>

      <span>
        Status: {claim.released ? "Approved" : "Pending"}
      </span>

      {!claim.released && (
        <button onClick={() => onApprove(index)}>
          Approve
        </button>
      )}
    </div>
  );
}
