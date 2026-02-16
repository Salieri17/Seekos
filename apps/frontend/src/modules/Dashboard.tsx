export default function Dashboard() {
  return (
    <div className="grid grid--two">
      <section className="panel">
        <h2>Observation Queue</h2>
        <p>Track upcoming events, alerts, and personal field notes.</p>
        <ul className="list">
          <li>Perseid meteor watch - 2026-08-11</li>
          <li>Jupiter transit window - 2026-08-14</li>
          <li>Instrument calibration log pending</li>
        </ul>
      </section>
      <section className="panel">
        <h2>Signal Intake</h2>
        <p>Latest feeds and community activity ready for ingestion.</p>
        <div className="chip-row">
          <span>4 new news drafts</span>
          <span>2 media albums staged</span>
          <span>Visibility index stable</span>
        </div>
      </section>
      <section className="panel">
        <h2>System Posture</h2>
        <p>All modules in scaffolded mode. Backend endpoints available.</p>
        <div className="status-grid">
          <div><strong>API</strong> v0.1</div>
          <div><strong>Storage</strong> Memory</div>
          <div><strong>Auth</strong> Placeholder</div>
          <div><strong>Plugins</strong> Ready</div>
        </div>
      </section>
      <section className="panel">
        <h2>Research Journal</h2>
        <p>Drafts sorted by last observation window.</p>
        <ul className="list">
          <li>Orion nebula log - draft</li>
          <li>Dark site checklist - revised</li>
          <li>Equipment manifest - pending</li>
        </ul>
      </section>
    </div>
  );
}
