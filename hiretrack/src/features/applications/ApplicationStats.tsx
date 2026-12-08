
import "../../styles/ApplicationStats.css";

interface ApplicationStatsProps {
  total: number;
  applied: number;
  interview: number;
  rejected: number;
  selected: number;
}

export default function ApplicationStats({
  total,
  applied,
  interview,
}: ApplicationStatsProps) {
  const active = applied + interview;

  return (
    <section className="stats-grid">
      <div className="stat-card">
        <div className="stat-card-top">
          <h3>Total Applications</h3>
          <span className="stat-icon blue">↗</span>
        </div>
        <div className="stat-value">{total}</div>
        <p className="stat-description">
          Your total job applications
        </p>
      </div>

      <div className="stat-card">
        <div className="stat-card-top">
          <h3>Active Applications</h3>
          <span className="stat-icon green">◉</span>
        </div>
        <div className="stat-value">{active}</div>
        <p className="stat-description">
          Applications currently in progress
        </p>
      </div>

      <div className="stat-card">
        <div className="stat-card-top">
          <h3>Interviews</h3>
          <span className="stat-icon purple">✦</span>
        </div>
        <div className="stat-value">{interview}</div>
        <p className="stat-description">
          Interviews received so far
        </p>
      </div>
    </section>
  );
}
