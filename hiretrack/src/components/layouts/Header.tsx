
import "./Header.css";

interface HeaderProps {
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
}

export default function Header({
  theme = "light",
  onToggleTheme = () => {},
}: HeaderProps) {
  return (
    <header className="app-header">
      <div className="header-title">
        <h1>Job Tracker</h1>
      </div>

      <div className="header-actions">
        <div className="header-search">
          <span>⌕</span>
          <input type="text" placeholder="Search..." />
        </div>

        <button className="header-icon" type="button">
          🔔
        </button>

        <button
          className="theme-toggle"
          type="button"
          onClick={onToggleTheme}
        >
          {theme === "light" ? "🌙" : "☀️"}
        </button>

        <div className="header-profile">
          <div className="profile-avatar">J</div>
          <span>⌄</span>
        </div>
      </div>
    </header>
  );
}
