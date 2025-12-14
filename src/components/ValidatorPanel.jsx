import ClaimCard from "./ClaimCard";

export default function ValidatorPanel({ claims, onApprove }) {
  return (
    <div className="card">
      <h3>Validator Panel</h3>

      {claims.length === 0 && <p>No claims</p>}

      {claims.map((claim, index) => (
        <ClaimCard
          key={index}
          claim={claim}
          index={index}
          onApprove={onApprove}
        />
      ))}
    </div>
  );
}
