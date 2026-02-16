import { useEffect, useMemo, useState } from "react";
import { Redirect, Route, Switch } from "react-router-dom";
import DossierLayout from "./layouts/DossierLayout";
import CalendarModule from "./modules/CalendarModule";
import NewsModule from "./modules/NewsModule";
import CommunityModule from "./modules/CommunityModule";
import WeatherModule from "./modules/WeatherModule";
import JournalModule from "./modules/JournalModule";
import Dashboard from "./modules/Dashboard";

const THEME_STORAGE_KEY = "seekos-theme";

type ThemeMode = "light" | "dark" | "red";

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>("dark");

  useEffect(() => {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY) as ThemeMode | null;
    if (saved) {
      setTheme(saved);
    }
  }, []);

  useEffect(() => {
    document.body.dataset.theme = theme;
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const themeLabel = useMemo(() => {
    if (theme === "light") return "Light";
    if (theme === "red") return "Red";
    return "Dark";
  }, [theme]);

  return (
    <DossierLayout themeLabel={themeLabel} onThemeChange={setTheme}>
      <Switch>
        <Route path="/" exact component={Dashboard} />
        <Route path="/calendar" component={CalendarModule} />
        <Route path="/news" component={NewsModule} />
        <Route path="/community" component={CommunityModule} />
        <Route path="/weather" component={WeatherModule} />
        <Route path="/journal" component={JournalModule} />
        <Redirect to="/" />
      </Switch>
    </DossierLayout>
  );
}
