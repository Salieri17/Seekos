import { PropsWithChildren } from "react";
import { NavLink } from "react-router-dom";

interface DossierLayoutProps {
  themeLabel: string;
  onThemeChange: (theme: "light" | "dark" | "red") => void;
}

export default function DossierLayout({ children, themeLabel, onThemeChange }: PropsWithChildren<DossierLayoutProps>) {
  return (
    <div className="dossier">
      <aside className="dossier__rail">
        <div className="brand">
          <div className="brand__stamp">Seekos</div>
          <div className="brand__subtitle">Observatory Dossier</div>
        </div>
        <nav className="rail__nav">
          <NavLink to="/" end>
            Dashboard
          </NavLink>
          <NavLink to="/calendar">Calendar</NavLink>
          <NavLink to="/news">News</NavLink>
          <NavLink to="/community">Community</NavLink>
          <NavLink to="/weather">Weather</NavLink>
          <NavLink to="/journal">Journal</NavLink>
        </nav>
        <div className="rail__footer">
          <div className="rail__label">Mode</div>
          <div className="rail__modes">
            <button type="button" onClick={() => onThemeChange("light")}>Light</button>
            <button type="button" onClick={() => onThemeChange("dark")}>Dark</button>
            <button type="button" onClick={() => onThemeChange("red")}>Red</button>
          </div>
          <div className="rail__status">Active: {themeLabel}</div>
        </div>
      </aside>
      <main className="dossier__workspace">
        <header className="workspace__header">
          <div>
            <div className="header__title">Seekos Research Hub</div>
            <div className="header__subtitle">Personal archive and community observatory</div>
          </div>
          <div className="header__chips">
            <span>Guest</span>
            <span>Offline Store</span>
            <span>API Ready</span>
          </div>
        </header>
        <section className="workspace__content">{children}</section>
      </main>
    </div>
  );
}
