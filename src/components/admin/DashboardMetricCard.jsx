import AdminIcon from "./AdminIcon";

export default function DashboardMetricCard({ metric }) {
  return (
    <article className="admin-metric-card">
      <div className="admin-metric-card__top">
        <span>{metric.label}</span>
        <span className="admin-metric-card__icon">
          <AdminIcon name={metric.icon} />
        </span>
      </div>
      <strong className="admin-metric-card__value">{metric.value}</strong>
      <div className="admin-metric-card__note">
        <span>{metric.note}</span>
      </div>
    </article>
  );
}
