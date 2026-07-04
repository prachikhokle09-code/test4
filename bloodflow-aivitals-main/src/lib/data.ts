// Dummy data for BloodIQ

export const BLOOD_GROUPS = ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"] as const;
export type BloodGroup = typeof BLOOD_GROUPS[number];

export const bloodGroupColors: Record<BloodGroup, string> = {
  "O+": "#ef4444",
  "O-": "#b91c1c",
  "A+": "#3b82f6",
  "A-": "#1d4ed8",
  "B+": "#10b981",
  "B-": "#047857",
  "AB+": "#f59e0b",
  "AB-": "#d97706",
};

export interface InventoryItem {
  group: BloodGroup;
  available: number;
  reserved: number;
  critical: number;
  nearExpiry: number;
  status: "Healthy" | "Low" | "Critical" | "Surplus";
  lastUpdated: string;
}

export const inventory: InventoryItem[] = [
  { group: "O+", available: 342, reserved: 68, critical: 100, nearExpiry: 24, status: "Healthy", lastUpdated: "2 min ago" },
  { group: "O-", available: 42, reserved: 12, critical: 60, nearExpiry: 4, status: "Critical", lastUpdated: "5 min ago" },
  { group: "A+", available: 278, reserved: 55, critical: 90, nearExpiry: 18, status: "Healthy", lastUpdated: "1 min ago" },
  { group: "A-", available: 68, reserved: 20, critical: 50, nearExpiry: 8, status: "Low", lastUpdated: "8 min ago" },
  { group: "B+", available: 195, reserved: 40, critical: 80, nearExpiry: 15, status: "Healthy", lastUpdated: "3 min ago" },
  { group: "B-", available: 34, reserved: 8, critical: 40, nearExpiry: 3, status: "Critical", lastUpdated: "6 min ago" },
  { group: "AB+", available: 88, reserved: 12, critical: 40, nearExpiry: 6, status: "Healthy", lastUpdated: "4 min ago" },
  { group: "AB-", available: 22, reserved: 6, critical: 25, nearExpiry: 2, status: "Low", lastUpdated: "10 min ago" },
];

export const totalUnits = inventory.reduce((s, i) => s + i.available, 0);

export const forecast7 = [
  { day: "Mon", inventory: 1080, demand: 940, shortage: 0 },
  { day: "Tue", inventory: 1050, demand: 980, shortage: 0 },
  { day: "Wed", inventory: 1020, demand: 1010, shortage: 0 },
  { day: "Thu", inventory: 995, demand: 1080, shortage: 85 },
  { day: "Fri", inventory: 940, demand: 1150, shortage: 210 },
  { day: "Sat", inventory: 910, demand: 1220, shortage: 310 },
  { day: "Sun", inventory: 880, demand: 1180, shortage: 300 },
];

export const monthlyTrend = Array.from({ length: 12 }).map((_, i) => {
  const m = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i];
  return {
    month: m,
    donations: 800 + Math.round(Math.sin(i / 2) * 120 + Math.random() * 80 + i * 15),
    demand: 780 + Math.round(Math.cos(i / 2) * 100 + Math.random() * 60 + i * 18),
    expired: 40 + Math.round(Math.random() * 30),
  };
});

export interface Donor {
  id: string;
  name: string;
  group: BloodGroup;
  distanceKm: number;
  lastDonation: string;
  eligible: boolean;
  availability: "Available" | "Busy" | "Unreachable";
  phone: string;
  avatar: string;
  lat: number;
  lng: number;
}

const donorNames = [
  "Aarav Sharma", "Vedashree Khokle", "Rohan Mehta", "Priya Nair", "Aditi Rao",
  "Kabir Iyer", "Bhoomi Patel", "Shrutika Deshmukh", "Arjun Reddy", "Isha Kapoor",
  "Neha Gupta", "Vikram Singh", "Ananya Joshi", "Karthik Menon", "Sanya Verma",
];

export const donors: Donor[] = donorNames.map((n, i) => ({
  id: `D-${1000 + i}`,
  name: n,
  group: BLOOD_GROUPS[i % 8],
  distanceKm: +(0.6 + Math.random() * 9).toFixed(1),
  lastDonation: `${Math.floor(30 + Math.random() * 300)} days ago`,
  eligible: Math.random() > 0.15,
  availability: (["Available","Available","Busy","Available","Unreachable"] as const)[i % 5],
  phone: `+91 9${Math.floor(100000000 + Math.random() * 899999999)}`,
  avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(n)}`,
  lat: 19.05 + (Math.random() - 0.5) * 0.15,
  lng: 72.87 + (Math.random() - 0.5) * 0.15,
}));

export interface Recommendation {
  id: string;
  title: string;
  reason: string;
  priority: "Critical" | "High" | "Medium" | "Low";
  confidence: number;
  impact: string;
  action: string;
  category: "Collection" | "Transfer" | "Notification" | "Prevention" | "Prediction";
}

export const recommendations: Recommendation[] = [
  { id: "r1", title: "Increase O+ collection by 24%", reason: "Predicted demand spike from 3 partner hospitals over next 72h.", priority: "High", confidence: 94, impact: "Avoids ~180 unit shortage", action: "Launch Campaign", category: "Collection" },
  { id: "r2", title: "Notify 12 eligible O- donors", reason: "Critical O- stock (42 units) below safety threshold of 60.", priority: "Critical", confidence: 98, impact: "Restores buffer within 24h", action: "Send Notifications", category: "Notification" },
  { id: "r3", title: "Transfer 8 B+ units to Apollo Andheri", reason: "Sister facility reporting surgical demand surge.", priority: "High", confidence: 91, impact: "Prevents 2 elective delays", action: "Initiate Transfer", category: "Transfer" },
  { id: "r4", title: "Reduce platelet wastage", reason: "24 units expire within 48h — reroute to trauma unit.", priority: "Medium", confidence: 87, impact: "Saves ₹2.4L in wastage", action: "Reroute Units", category: "Prevention" },
  { id: "r5", title: "High dengue risk detected in Andheri West", reason: "Weather + case data indicate 42% platelet demand rise.", priority: "High", confidence: 89, impact: "Preempts platelet shortage", action: "Prepare Stock", category: "Prediction" },
  { id: "r6", title: "Predicted A- shortage in 2 days", reason: "Consumption trend + scheduled surgeries.", priority: "High", confidence: 92, impact: "Avoid Level-2 alert", action: "Schedule Drive", category: "Prediction" },
];

export interface ExpiryUnit {
  id: string;
  group: BloodGroup;
  units: number;
  expiresIn: string;
  recommendation: "Use First" | "Transfer" | "Monitor";
  priority: "Critical" | "High" | "Medium";
  location: string;
}

export const expiryUnits: ExpiryUnit[] = [
  { id: "BU-2041", group: "O+", units: 6, expiresIn: "18h", recommendation: "Use First", priority: "Critical", location: "Cold Storage A" },
  { id: "BU-2042", group: "AB+", units: 3, expiresIn: "22h", recommendation: "Transfer", priority: "Critical", location: "Cold Storage B" },
  { id: "BU-2051", group: "A+", units: 12, expiresIn: "2d 4h", recommendation: "Use First", priority: "High", location: "Cold Storage A" },
  { id: "BU-2062", group: "B+", units: 9, expiresIn: "5d 1h", recommendation: "Transfer", priority: "Medium", location: "Cold Storage C" },
  { id: "BU-2070", group: "O-", units: 4, expiresIn: "6d 12h", recommendation: "Monitor", priority: "Medium", location: "Cold Storage A" },
  { id: "BU-2081", group: "A-", units: 7, expiresIn: "11d 8h", recommendation: "Monitor", priority: "Medium", location: "Cold Storage B" },
];

export const notifications = [
  { id: 1, type: "emergency", title: "Emergency: O- critical", desc: "Fortis Hospital requests 4 O- units immediately.", time: "2m ago" },
  { id: 2, type: "expiry", title: "6 O+ units expiring in 18h", desc: "Cold Storage A — action recommended.", time: "12m ago" },
  { id: 3, type: "ai", title: "AI Insight: Dengue surge predicted", desc: "Platelet demand up 42% in Andheri West.", time: "45m ago" },
  { id: 4, type: "donor", title: "Donor accepted request", desc: "Rohan Mehta (O-) confirmed for 4:30 PM.", time: "1h ago" },
  { id: 5, type: "hospital", title: "Hospital request received", desc: "Apollo Andheri — 8 B+ units by 6 PM.", time: "2h ago" },
];

export const hospitals = [
  { name: "Apollo Andheri", performance: 96, requests: 128, fulfilled: 123 },
  { name: "Fortis Mulund", performance: 92, requests: 104, fulfilled: 96 },
  { name: "Lilavati Bandra", performance: 89, requests: 87, fulfilled: 77 },
  { name: "Nanavati Vile Parle", performance: 94, requests: 76, fulfilled: 72 },
  { name: "Hinduja Mahim", performance: 88, requests: 63, fulfilled: 55 },
];

export const heatmapZones = [
  { name: "Andheri West", risk: 0.86, x: 30, y: 42 },
  { name: "Bandra East", risk: 0.62, x: 46, y: 55 },
  { name: "Mulund", risk: 0.34, x: 72, y: 24 },
  { name: "Powai", risk: 0.48, x: 60, y: 34 },
  { name: "Dadar", risk: 0.72, x: 40, y: 66 },
  { name: "Colaba", risk: 0.28, x: 34, y: 84 },
  { name: "Ghatkopar", risk: 0.58, x: 68, y: 46 },
  { name: "Borivali", risk: 0.44, x: 22, y: 22 },
];

export const predictionAccuracy = [
  { name: "Mon", accuracy: 92 },
  { name: "Tue", accuracy: 94 },
  { name: "Wed", accuracy: 91 },
  { name: "Thu", accuracy: 96 },
  { name: "Fri", accuracy: 95 },
  { name: "Sat", accuracy: 97 },
  { name: "Sun", accuracy: 94 },
];
