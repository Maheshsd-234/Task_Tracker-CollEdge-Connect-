import Button from './Button';

const Header = ({ onAddTask }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-brand">
          <div className="header-logo">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="#6366f1" />
              <path d="M8 16l5 5 11-11" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <h1 className="header-title">TaskFlow</h1>
            <p className="header-subtitle">Organize. Prioritize. Achieve.</p>
          </div>
        </div>
        <Button variant="primary" onClick={onAddTask} className="header-add-btn">
          + New Task
        </Button>
      </div>
    </header>
  );
};

export default Header;
