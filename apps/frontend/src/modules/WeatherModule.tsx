export default function WeatherModule() {
  return (
    <div className="grid grid--two">
      <section className="panel">
        <h2>Location Control</h2>
        <div className="form-grid">
          <input type="text" placeholder="Location name" />
          <input type="text" placeholder="Latitude" />
          <input type="text" placeholder="Longitude" />
        </div>
        <button className="primary">Compute Visibility</button>
      </section>
      <section className="panel">
        <h2>Visibility Index</h2>
        <div className="visibility-meter">
          <div className="meter-bar" style={{ width: "62%" }}></div>
        </div>
        <div className="meter-label">Index: 62 / 100</div>
      </section>
      <section className="panel panel--wide">
        <h2>Regional Map</h2>
        <div className="map-placeholder">Interactive map placeholder</div>
      </section>
    </div>
  );
}
