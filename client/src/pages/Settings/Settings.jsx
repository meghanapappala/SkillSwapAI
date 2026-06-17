import { useDarkMode } from "../../hooks/useDarkMode";

function Settings() {
  const [darkMode, setDarkMode] = useDarkMode();

  return (
    <div className="page">
      <section className="section-heading">
        <p className="eyebrow">Settings</p>
        <h1>Control notifications, theme, and session preferences.</h1>
      </section>
      <div className="settings-grid">
        <label className="setting-card">
          <span>
            <strong>Dark mode</strong>
            <small>Use a calmer interface for evening learning.</small>
          </span>
          <input type="checkbox" checked={darkMode} onChange={(event) => setDarkMode(event.target.checked)} />
        </label>
        <label className="setting-card">
          <span>
            <strong>Session reminders</strong>
            <small>Notify me before accepted swaps.</small>
          </span>
          <input type="checkbox" defaultChecked />
        </label>
        <label className="setting-card">
          <span>
            <strong>Nearby users</strong>
            <small>Prioritize matches in my city.</small>
          </span>
          <input type="checkbox" defaultChecked />
        </label>
      </div>
    </div>
  );
}

export default Settings;
