export const riskZones = [
  { id: 1, lat: 28.6139, lng: 77.2090, location: "Connaught Place, Delhi", risk: "high", score: 92, timeWindow: "6PM - 10PM", action: "Deploy patrol units", weather: "Foggy" },
  { id: 2, lat: 28.5355, lng: 77.3910, location: "Noida Sector 18", risk: "high", score: 87, timeWindow: "8AM - 11AM", action: "Install speed cameras", weather: "Clear" },
  { id: 3, lat: 28.4595, lng: 77.0266, location: "Gurugram NH-48", risk: "medium", score: 64, timeWindow: "5PM - 8PM", action: "Add warning signage", weather: "Rainy" },
  { id: 4, lat: 28.7041, lng: 77.1025, location: "Rohini, Delhi", risk: "medium", score: 58, timeWindow: "10PM - 2AM", action: "Increase street lighting", weather: "Clear" },
  { id: 5, lat: 28.6562, lng: 77.2410, location: "Karol Bagh, Delhi", risk: "low", score: 31, timeWindow: "2PM - 5PM", action: "Monitor traffic flow", weather: "Sunny" },
  { id: 6, lat: 28.5672, lng: 77.3219, location: "Laxmi Nagar, Delhi", risk: "high", score: 89, timeWindow: "7AM - 9AM", action: "Deploy traffic police", weather: "Foggy" },
  { id: 7, lat: 28.6304, lng: 77.2177, location: "Paharganj, Delhi", risk: "low", score: 22, timeWindow: "12PM - 3PM", action: "Standard monitoring", weather: "Clear" },
  { id: 8, lat: 28.5921, lng: 77.0460, location: "Dwarka Sector 10", risk: "medium", score: 55, timeWindow: "6AM - 9AM", action: "Add speed breakers", weather: "Misty" },
];

export const alertsData = [
  { id: 1, location: "Connaught Place, Delhi", score: 92, risk: "high", action: "Deploy patrol units immediately", timestamp: "2026-03-26T18:30:00", status: "active" },
  { id: 2, location: "Laxmi Nagar, Delhi", score: 89, risk: "high", action: "Deploy traffic police", timestamp: "2026-03-26T17:45:00", status: "active" },
  { id: 3, location: "Noida Sector 18", score: 87, risk: "high", action: "Install speed cameras", timestamp: "2026-03-26T16:20:00", status: "acknowledged" },
  { id: 4, location: "Gurugram NH-48", score: 64, risk: "medium", action: "Add warning signage", timestamp: "2026-03-26T15:10:00", status: "active" },
  { id: 5, location: "Rohini, Delhi", score: 58, risk: "medium", action: "Increase street lighting", timestamp: "2026-03-26T14:00:00", status: "resolved" },
  { id: 6, location: "Dwarka Sector 10", score: 55, risk: "medium", action: "Add speed breakers", timestamp: "2026-03-26T13:30:00", status: "acknowledged" },
  { id: 7, location: "Karol Bagh, Delhi", score: 31, risk: "low", action: "Monitor traffic flow", timestamp: "2026-03-26T12:00:00", status: "resolved" },
  { id: 8, location: "Paharganj, Delhi", score: 22, risk: "low", action: "Standard monitoring", timestamp: "2026-03-26T11:00:00", status: "resolved" },
];

export const riskTrendData = [
  { time: "00:00", risk: 30 }, { time: "03:00", risk: 18 }, { time: "06:00", risk: 45 },
  { time: "09:00", risk: 78 }, { time: "12:00", risk: 55 }, { time: "15:00", risk: 62 },
  { time: "18:00", risk: 91 }, { time: "21:00", risk: 84 }, { time: "24:00", risk: 40 },
];

export const regionRiskData = [
  { region: "Delhi Central", risk: 88 }, { region: "Noida", risk: 74 },
  { region: "Gurugram", risk: 65 }, { region: "Rohini", risk: 58 },
  { region: "Dwarka", risk: 52 }, { region: "Faridabad", risk: 43 },
];

export const weatherCorrelationData = [
  { month: "Jan", accidents: 120, rain: 20 }, { month: "Feb", accidents: 98, rain: 15 },
  { month: "Mar", accidents: 145, rain: 35 }, { month: "Apr", accidents: 110, rain: 28 },
  { month: "May", accidents: 160, rain: 55 }, { month: "Jun", accidents: 210, rain: 120 },
  { month: "Jul", accidents: 245, rain: 180 }, { month: "Aug", accidents: 230, rain: 165 },
  { month: "Sep", accidents: 190, rain: 95 }, { month: "Oct", accidents: 140, rain: 40 },
  { month: "Nov", accidents: 115, rain: 22 }, { month: "Dec", accidents: 130, rain: 18 },
];

export const trafficDensityData = [
  { hour: "6AM", density: 45, accidents: 12 }, { hour: "8AM", density: 92, accidents: 34 },
  { hour: "10AM", density: 68, accidents: 18 }, { hour: "12PM", density: 75, accidents: 22 },
  { hour: "2PM", density: 60, accidents: 15 }, { hour: "4PM", density: 80, accidents: 28 },
  { hour: "6PM", density: 95, accidents: 42 }, { hour: "8PM", density: 85, accidents: 35 },
  { hour: "10PM", density: 55, accidents: 20 }, { hour: "12AM", density: 30, accidents: 8 },
];

export const statsCards = [
  { label: "Total High-Risk Zones", value: "24", change: "+3", trend: "up", color: "red" },
  { label: "Predicted Accidents (48h)", value: "67", change: "+12", trend: "up", color: "orange" },
  { label: "Weather Impact Score", value: "7.4", change: "-0.3", trend: "down", color: "blue" },
  { label: "Traffic Density Index", value: "82%", change: "+5%", trend: "up", color: "green" },
];

const locations = [
  "Outer Ring Road, Delhi", "MG Road, Gurugram", "Yamuna Expressway",
  "NH-24 Ghaziabad", "Mathura Road, Delhi", "Mehrauli-Badarpur Road",
];
const actions = [
  "Deploy patrol units", "Install speed cameras", "Add warning signage",
  "Increase street lighting", "Deploy traffic police", "Add speed breakers",
];

export function generateRandomAlert() {
  const risks = ["high", "medium", "low"];
  const risk = risks[Math.floor(Math.random() * risks.length)];
  const score = risk === "high" ? Math.floor(Math.random() * 15) + 80
    : risk === "medium" ? Math.floor(Math.random() * 20) + 50
    : Math.floor(Math.random() * 30) + 10;
  return {
    id: Date.now(),
    location: locations[Math.floor(Math.random() * locations.length)],
    score,
    risk,
    action: actions[Math.floor(Math.random() * actions.length)],
    timestamp: new Date().toISOString(),
    status: "active",
  };
}
