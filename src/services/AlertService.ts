// AlertService — Alert management with localStorage persistence
// Handles: load, resolve, comment, sort, filter, history, unread tracking

import alertDataJson from '@/data/alertData.json';

export interface Alert {
  id: string;
  title: string;
  description: string;
  severity: 'high' | 'medium' | 'low';
  timestamp: string;
  action: string;
  category: string;
  escalationLevel?: number;
  expiresIn?: string;
  status: 'active' | 'resolved';
}

interface AlertState {
  resolved: string[];
  comments: Record<string, string[]>;
  assignments: Record<string, string>;
  readNotifications: number[];
}

const ALERT_STATE_KEY = 'synapse_alert_state';

const delay = (ms: number = 150) => new Promise(resolve => setTimeout(resolve, ms));

function getAlertState(): AlertState {
  const saved = localStorage.getItem(ALERT_STATE_KEY);
  return saved ? JSON.parse(saved) : { resolved: [], comments: {}, assignments: {}, readNotifications: [] };
}

function saveAlertState(state: AlertState): void {
  localStorage.setItem(ALERT_STATE_KEY, JSON.stringify(state));
}

export const AlertService = {
  // GET /api/alerts
  async fetchAlerts(): Promise<Alert[]> {
    await delay();
    const state = getAlertState();
    return (alertDataJson.alerts as Alert[]).map(a => ({
      ...a,
      status: state.resolved.includes(a.id) ? 'resolved' as const : 'active' as const,
    }));
  },

  // PUT /api/alerts/:id/resolve
  async markResolved(id: string): Promise<void> {
    await delay(100);
    const state = getAlertState();
    if (!state.resolved.includes(id)) {
      state.resolved.push(id);
      saveAlertState(state);
    }
  },

  // PUT /api/alerts/:id/unresolve
  async markUnresolved(id: string): Promise<void> {
    await delay(100);
    const state = getAlertState();
    state.resolved = state.resolved.filter(r => r !== id);
    saveAlertState(state);
  },

  // POST /api/alerts/:id/comment
  async addComment(id: string, comment: string): Promise<string[]> {
    await delay(100);
    const state = getAlertState();
    if (!state.comments[id]) state.comments[id] = [];
    state.comments[id].push(comment);
    saveAlertState(state);
    return state.comments[id];
  },

  // GET /api/alerts/:id/comments
  async getComments(id: string): Promise<string[]> {
    await delay(50);
    const state = getAlertState();
    return state.comments[id] || [];
  },

  // PUT /api/alerts/:id/assign
  async assignDepartment(id: string, department: string): Promise<void> {
    await delay(100);
    const state = getAlertState();
    state.assignments[id] = department;
    saveAlertState(state);
  },

  // GET /api/alerts/:id/assignment
  getAssignment(id: string): string | null {
    const state = getAlertState();
    return state.assignments[id] || null;
  },

  // GET all assignments
  getAssignments(): Record<string, string> {
    return getAlertState().assignments;
  },

  // GET all comments
  getAllComments(): Record<string, string[]> {
    return getAlertState().comments;
  },

  // GET resolved IDs
  getResolvedIds(): string[] {
    return getAlertState().resolved;
  },

  // Sort alerts by severity or time
  sortAlerts(alerts: Alert[], sortBy: 'severity' | 'time'): Alert[] {
    const severityOrder = { high: 0, medium: 1, low: 2 };
    if (sortBy === 'severity') {
      return [...alerts].sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);
    }
    return [...alerts]; // time is default order from JSON
  },

  // Filter by status
  filterByStatus(alerts: Alert[], status: 'active' | 'resolved' | 'all'): Alert[] {
    if (status === 'all') return alerts;
    return alerts.filter(a => a.status === status);
  },

  // Notification tracking
  getReadNotifications(): number[] {
    return getAlertState().readNotifications;
  },

  markNotificationRead(id: number): void {
    const state = getAlertState();
    if (!state.readNotifications.includes(id)) {
      state.readNotifications.push(id);
      saveAlertState(state);
    }
  },

  markAllNotificationsRead(ids: number[]): void {
    const state = getAlertState();
    state.readNotifications = [...new Set([...state.readNotifications, ...ids])];
    saveAlertState(state);
  },

  getUnreadCount(totalAlerts: number): number {
    const state = getAlertState();
    const topAlerts = Math.min(totalAlerts, 4);
    return topAlerts - state.readNotifications.filter(id => id < topAlerts).length;
  },
};
