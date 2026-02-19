// AuthService — Authentication & session management
// Uses localStorage for persistence; future: replace with API calls

export interface User {
  email: string;
  password: string;
  name: string;
  role: 'admin' | 'executive' | 'analyst';
}

const USERS_KEY = 'synapse_users';
const CURRENT_USER_KEY = 'synapse_current_user';
const LAST_ACTIVITY_KEY = 'synapse_last_activity';
const SESSION_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes

// Simulate async API calls
const delay = (ms: number = 200) => new Promise(resolve => setTimeout(resolve, ms));

export const AuthService = {
  async getUsers(): Promise<User[]> {
    await delay();
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  },

  async signup(user: User): Promise<{ success: boolean; message: string }> {
    await delay(300);
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]') as User[];
    const exists = users.find(u => u.email === user.email);
    if (exists) {
      return { success: false, message: 'User already exists with this email.' };
    }
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return { success: true, message: 'Account created successfully.' };
  },

  async login(email: string, password: string): Promise<{ success: boolean; user?: User; message: string }> {
    await delay(300);
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]') as User[];
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
      localStorage.setItem(LAST_ACTIVITY_KEY, Date.now().toString());
      return { success: true, user, message: 'Login successful.' };
    }
    return { success: false, message: 'Invalid credentials. Please sign up first.' };
  },

  logout(): void {
    localStorage.removeItem(CURRENT_USER_KEY);
    localStorage.removeItem(LAST_ACTIVITY_KEY);
  },

  getCurrentUser(): User | null {
    const u = localStorage.getItem(CURRENT_USER_KEY);
    return u ? JSON.parse(u) : null;
  },

  setCurrentUser(user: User | null): void {
    if (user) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
      localStorage.setItem(LAST_ACTIVITY_KEY, Date.now().toString());
    } else {
      localStorage.removeItem(CURRENT_USER_KEY);
      localStorage.removeItem(LAST_ACTIVITY_KEY);
    }
  },

  isAuthenticated(): boolean {
    const user = this.getCurrentUser();
    if (!user) return false;

    // Check session timeout
    const lastActivity = localStorage.getItem(LAST_ACTIVITY_KEY);
    if (lastActivity) {
      const elapsed = Date.now() - parseInt(lastActivity, 10);
      if (elapsed > SESSION_TIMEOUT_MS) {
        this.logout();
        return false;
      }
    }
    return true;
  },

  refreshActivity(): void {
    if (this.getCurrentUser()) {
      localStorage.setItem(LAST_ACTIVITY_KEY, Date.now().toString());
    }
  },

  getUserRole(): User['role'] | null {
    const user = this.getCurrentUser();
    return user ? user.role : null;
  },

  hasRole(allowedRoles: User['role'][]): boolean {
    const role = this.getUserRole();
    return role ? allowedRoles.includes(role) : false;
  },

  async updateProfile(updates: Partial<User>): Promise<{ success: boolean }> {
    await delay(200);
    const user = this.getCurrentUser();
    if (!user) return { success: false };

    const updated = { ...user, ...updates };
    this.setCurrentUser(updated);

    // Also update in users list
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]') as User[];
    const idx = users.findIndex(u => u.email === user.email);
    if (idx >= 0) {
      users[idx] = updated;
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }

    return { success: true };
  },
};
