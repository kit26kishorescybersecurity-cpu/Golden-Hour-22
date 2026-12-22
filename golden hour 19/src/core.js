// Shared logic for the web demo and the API. Thresholds are illustrative, not validated.

// Demo hospitals (fictional). Replace with a verified registry.
export const HOSPITALS = [
  { name: 'Demo City Trauma Centre', lat: 8.19, lng: 77.43, emergency: true, blood: ['O+', 'O-', 'A+', 'B+'] },
  { name: 'Demo General Hospital', lat: 8.17, lng: 77.41, emergency: true, blood: ['A+', 'B+'] },
  { name: 'Demo Clinic', lat: 8.18, lng: 77.42, emergency: false, blood: [] },
];

export function severity({ impactG = 0, angularVelocity = 0, airbag = false }) {
  if (airbag || impactG >= 8 || (impactG >= 4 && angularVelocity >= 180)) return 'severe';
  if (impactG >= 4 || angularVelocity >= 180) return 'moderate';
  return 'none';
}

// 0-100. Low scores go to a human operator; they are never silently dropped.
export function trustScore(e) {
  let s = 0;
  if (e.impactG >= 4) s += 35;
  if (e.angularVelocity >= 90) s += 20;
  if (e.airbag) s += 25;
  if (e.speedBefore >= 20 && e.speedAfter <= 5) s += 20;
  return s;
}

const km = (a, b) => {
  const r = Math.PI / 180;
  const h = Math.sin(((b.lat - a.lat) * r) / 2) ** 2 +
    Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lng - a.lng) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
};

export function rankHospitals(e, list = HOSPITALS) {
  return list
    .filter(h => h.emergency)
    .map(h => ({ ...h, distance: km(e, h), hasBlood: !e.bloodGroup || h.blood.includes(e.bloodGroup) }))
    .sort((a, b) => b.hasBlood - a.hasBlood || a.distance - b.distance);
}

export function processIncident(e) {
  const level = severity(e);
  const trust = trustScore(e);
  const status = level === 'none' ? 'ignored' : trust >= 60 ? 'alert' : 'verify';
  return {
    ...e, level, trust, status,
    time: e.time || new Date().toISOString(),
    mapUrl: `https://www.google.com/maps/dir/?api=1&destination=${e.lat},${e.lng}`,
    hospitals: status === 'ignored' ? [] : rankHospitals(e),
  };
}
