export default function JournalModule() {
  return (
    <div className="grid grid--two">
      <section className="panel">
        <h2>Entry Index</h2>
        <ul className="list">
          <li>2026-02-16 - Polar alignment notes</li>
          <li>2026-02-12 - M31 imaging run</li>
          <li>2026-02-05 - Wide field sketch</li>
        </ul>
      </section>
      <section className="panel">
        <h2>Rich Notes</h2>
        <textarea className="journal" placeholder="Write your observation log..." />
        <div className="chip-row">
          <button>Insert Link</button>
          <button>Attach Media</button>
          <button>Save Draft</button>
        </div>
      </section>
    </div>
  );
}
