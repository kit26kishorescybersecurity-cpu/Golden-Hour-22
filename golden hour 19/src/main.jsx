import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { processIncident } from './core.js';
import './style.css';

const base = { lat: 8.1833, lng: 77.4119, bloodGroup: 'O+' };
const SCENARIOS = {
  'Severe crash': { impactG: 11, angularVelocity: 260, airbag: true, speedBefore: 60, speedAfter: 0 },
  'Unclear impact': { impactG: 5, angularVelocity: 60, airbag: false, speedBefore: 30, speedAfter: 25 },
  'Road bump': { impactG: 2, angularVelocity: 20, airbag: false, speedBefore: 40, speedAfter: 38 },
};
const TEXT = { alert: 'Alert hospitals now', verify: 'Operator must call and verify', ignored: 'No crash detected' };

function App() {
  const [r, setR] = useState(null);
  const [start, setStart] = useState(null);
  const run = name => { setR(processIncident({ ...base, ...SCENARIOS[name] })); setStart(new Date()); };
  const deadline = start && new Date(start.getTime() + 3600000).toLocaleTimeString();

  return (
    <main>
      <h1>Golden Hour</h1>
      <p>Simulate a telematics signal and see where the alert would go.</p>
      <div className="row">{Object.keys(SCENARIOS).map(n => <button key={n} onClick={() => run(n)}>{n}</button>)}</div>
      {!r ? <p>Choose a scenario to start.</p> : (
        <section aria-live="polite">
          <h2 className={r.status}>{TEXT[r.status]}</h2>
          <p>Severity: {r.level}. Trust score: {r.trust}/100.</p>
          {r.status !== 'ignored' && <>
            <p>Golden hour ends at {deadline}. <a href={r.mapUrl} target="_blank" rel="noreferrer">Open route in Google Maps</a></p>
            <ol>{r.hospitals.map(h => (
              <li key={h.name}><strong>{h.name}</strong><br />
                {h.distance.toFixed(1)} km straight line, {r.bloodGroup} blood {h.hasBlood ? 'listed' : 'not listed'}</li>
            ))}</ol>
          </>}
        </section>
      )}
      <small>Prototype with fictional hospitals. It does not contact anyone. In an emergency in India, call 108.</small>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
