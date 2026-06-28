const StatsCard = ({ label, count, color, active, onClick }) => {
  return (
    <button
      className={`stats-card ${active ? 'stats-card-active' : ''}`}
      onClick={onClick}
      style={{ '--accent-color': color }}
      type="button"
    >
      <span className="stats-count">{count}</span>
      <span className="stats-label">{label}</span>
    </button>
  );
};

export default StatsCard;
