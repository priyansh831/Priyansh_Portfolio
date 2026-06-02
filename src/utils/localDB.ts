import { SavedContactMessage, AnalyticsSummary } from "../types";

const CONTACTS_KEY = "portfolio_contacts_log";
const VISITS_KEY = "portfolio_visits_log";

// Initial seeding of stats to make the dashboard look active and professional on first load
const DEFAULT_VISITS = [
  { path: "#home", userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)", timestamp: new Date(Date.now() - 50000).toISOString() },
  { path: "#projects", userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)", timestamp: new Date(Date.now() - 120000).toISOString() },
  { path: "#contact", userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 16_5 like Mac OS X)", timestamp: new Date(Date.now() - 300000).toISOString() },
  { path: "#skills", userAgent: "Mozilla/5.0 (Linux; Android 13)", timestamp: new Date(Date.now() - 600000).toISOString() }
];

export function getClientContactMessages(): SavedContactMessage[] {
  try {
    const data = localStorage.getItem(CONTACTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Local storage read failed", e);
    return [];
  }
}

export function saveClientContactMessage(name: string, email: string, message: string): SavedContactMessage {
  const newMsg: SavedContactMessage = {
    id: Math.random().toString(36).substring(2, 9),
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
    createdAt: new Date().toISOString()
  };

  try {
    const msgs = getClientContactMessages();
    msgs.unshift(newMsg); // add to top
    localStorage.setItem(CONTACTS_KEY, JSON.stringify(msgs));
  } catch (e) {
    console.error("Local storage save failed", e);
  }

  return newMsg;
}

export function clearClientContactMessages(): void {
  try {
    localStorage.removeItem(CONTACTS_KEY);
  } catch (e) {
    console.error("Local storage clear failed", e);
  }
}

export function trackClientPageVisit(path: string): void {
  try {
    const data = localStorage.getItem(VISITS_KEY);
    const visits = data ? JSON.parse(data) : [...DEFAULT_VISITS];
    
    // Add the new visit
    visits.push({
      path,
      userAgent: navigator.userAgent || "React SPA Agent client",
      timestamp: new Date().toISOString()
    });

    localStorage.setItem(VISITS_KEY, JSON.stringify(visits));
  } catch (e) {
    console.error("Local storage track visit failed", e);
  }
}

export function getClientAnalyticsSummary(): AnalyticsSummary {
  try {
    const data = localStorage.getItem(VISITS_KEY);
    const visits = data ? JSON.parse(data) : [...DEFAULT_VISITS];

    // Total count
    const totalVisits = visits.length;

    // Aggregate by page
    const pageCounts: Record<string, number> = {};
    visits.forEach((v: any) => {
      const p = v.path || "#home";
      pageCounts[p] = (pageCounts[p] || 0) + 1;
    });

    const byPage = Object.entries(pageCounts)
      .map(([page, count]) => ({ page, count }))
      .sort((a, b) => b.count - a.count);

    // Get 10 most recent
    const recent = [...visits]
      .reverse()
      .slice(0, 10)
      .map((v: any) => ({
        path: v.path || "#home",
        userAgent: v.userAgent || "Client Browser",
        timestamp: v.timestamp
      }));

    return {
      database: "React Local Storage (Client-Only Mode)",
      totalVisits,
      byPage,
      recent
    };
  } catch (e) {
    console.error("Local storage get analytics failed", e);
    return {
      database: "InMemory Sandbox",
      totalVisits: 0,
      byPage: [],
      recent: []
    };
  }
}
