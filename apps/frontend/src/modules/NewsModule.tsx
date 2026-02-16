export default function NewsModule() {
  return (
    <div className="grid grid--two">
      <section className="panel">
        <h2>Feed Controls</h2>
        <div className="filter-group">
          <label>
            Source
            <select>
              <option>All</option>
              <option>Observatories</option>
              <option>Space Agencies</option>
              <option>Community</option>
            </select>
          </label>
          <label>
            Tags
            <input type="text" placeholder="exoplanets, radio" />
          </label>
        </div>
        <div className="notice">Ingestion pipeline queued for future automation.</div>
      </section>
      <section className="panel">
        <h2>Signal Drafts</h2>
        <div className="card-list">
          <article className="card">
            <h3>Deep field survey unlocks new targets</h3>
            <p>Placeholder item for future scraped content.</p>
            <span className="badge">Draft</span>
          </article>
          <article className="card">
            <h3>Near earth object watch update</h3>
            <p>External feed integration ready.</p>
            <span className="badge">Queued</span>
          </article>
        </div>
      </section>
    </div>
  );
}
