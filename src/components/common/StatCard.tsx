type StatCardProps = {
  label: string
  value: string
  trend?: string
}

const StatCard = ({ label, value, trend }: StatCardProps) => (
  <article className="stat-card">
    <p className="muted-text">{label}</p>
    <strong>{value}</strong>
    {trend && <span className="trend">{trend}</span>}
  </article>
)

export default StatCard
