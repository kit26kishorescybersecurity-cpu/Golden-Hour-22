import express from 'express';
import { processIncident } from '../src/core.js';

const app = express();
app.use(express.json());
const incidents = [];

// Telematics devices post here. Add authentication before any real use.
app.post('/api/incidents', (req, res) => {
  const b = req.body || {};
  if (!Number.isFinite(b.lat) || !Number.isFinite(b.lng))
    return res.status(400).json({ error: 'lat and lng must be numbers' });
  const result = processIncident(b);
  incidents.unshift(result);
  res.status(201).json(result);
});
app.get('/api/incidents', (_req, res) => res.json(incidents));

app.listen(3000, () => console.log('API on http://localhost:3000'));
