import './Stats.css'

const stats = [
  { value: '3', label: 'Grammy Awards' },
  { value: '2020', label: 'Breakthrough Year' },
  { value: '#1', label: 'Billboard Hot 100' },
  { value: 'BSc', label: 'Health Admin Degree' },
]

export default function Stats() {
  return (
    <section className="section">
      <h2>By the Numbers</h2>
      <div className="stats-grid">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card">
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
