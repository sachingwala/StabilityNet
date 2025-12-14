export default function StatsPanel({ balance, claims }) {
  const releasedCount = claims.filter(c => c.released).length;

  return (
    <div className="card">
      <h3>Stats</h3>
      <p>Total Funds: {balance} ETH</p>
      <p>Total Claims: {claims.length}</p>
      <p>Released Claims: {releasedCount}</p>
    </div>
  );
}
