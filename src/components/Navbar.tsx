import { useState, useRef, useEffect, useCallback } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, Bell, Search, LogOut, AlertTriangle, TrendingUp, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import GlowLogo from "./GlowLogo";
import { useAuth } from "@/context/AuthContext";
import { AlertService } from "@/services/AlertService";
import { DataService } from "@/services/DataService";
import alertDataJson from "@/data/alertData.json";

const publicLinks = [
  { label: "Home", to: "/" },
];

const roleNavLinks: Record<string, { label: string; to: string }[]> = {
  admin: [
    { label: "Dashboard", to: "/dashboard" },
    { label: "Alerts", to: "/alerts" },
    { label: "Simulation", to: "/simulation" },
    { label: "Scorecard", to: "/scorecard" },
    { label: "Metrics", to: "/metrics" },
    { label: "Data Sources", to: "/data-sources" },
    { label: "Settings", to: "/settings" },
  ],
  analyst: [
    { label: "Dashboard", to: "/dashboard" },
    { label: "Alerts", to: "/alerts" },
    { label: "Scorecard", to: "/scorecard" },
    { label: "Metrics", to: "/metrics" },
    { label: "Data Sources", to: "/data-sources" },
  ],
  executive: [
    { label: "Dashboard", to: "/dashboard" },
    { label: "Alerts", to: "/alerts" },
    { label: "Scorecard", to: "/scorecard" },
    { label: "Settings", to: "/settings" },
  ],
};

const searchableItems = [
  { label: "Dashboard", to: "/dashboard", category: "Page" },
  { label: "Alerts", to: "/alerts", category: "Page" },
  { label: "Simulation", to: "/simulation", category: "Page" },
  { label: "Scorecard", to: "/scorecard", category: "Page" },
  { label: "Metrics Library", to: "/metrics", category: "Page" },
  { label: "Data Sources", to: "/data-sources", category: "Page" },
  { label: "Settings", to: "/settings", category: "Page" },
  { label: "Pulse Score", to: "/dashboard", category: "Metric" },
  { label: "Risk Index", to: "/dashboard", category: "Metric" },
  { label: "Sentiment Index", to: "/dashboard", category: "Metric" },
  { label: "Revenue Forecast", to: "/dashboard", category: "Metric" },
  { label: "Customer Churn", to: "/dashboard", category: "Metric" },
  { label: "Financial Volatility", to: "/alerts", category: "Alert" },
  { label: "Employee Dissatisfaction", to: "/alerts", category: "Alert" },
  { label: "Supply Chain Risk", to: "/alerts", category: "Alert" },
  { label: "Department Performance", to: "/scorecard", category: "Metric" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchResults, setSearchResults] = useState<Array<{ label: string; category: string; to: string; description?: string }>>([]);
  const [readNotifs, setReadNotifs] = useState<Set<number>>(() => new Set(AlertService.getReadNotifications()));
  const searchRef = useRef<HTMLDivElement>(null);
  const { user, logout: authLogout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = user ? [...publicLinks, ...(roleNavLinks[user.role] || roleNavLinks.admin)] : publicLinks;

  const alerts = alertDataJson.alerts;
  const notifItems = alerts.slice(0, 4).map((a, i) => ({
    text: a.title,
    desc: a.description.slice(0, 60) + "...",
    time: a.timestamp,
    severity: a.severity as "high" | "medium" | "low",
    id: i,
  }));
  const unreadCount = notifItems.filter(n => !readNotifs.has(n.id)).length;

  // Global search using DataService
  const handleSearch = useCallback(async (query: string) => {
    setSearchQuery(query);
    if (query.length >= 2) {
      const results = await DataService.globalSearch(query);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const logout = () => {
    authLogout();
    navigate("/");
  };

  const markAllRead = () => {
    const ids = notifItems.map(n => n.id);
    setReadNotifs(new Set(ids));
    AlertService.markAllNotificationsRead(ids);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/30">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-3">
          <GlowLogo size="sm" />
          <span className="font-display text-lg font-bold gradient-text hidden sm:block">SYNAPSE</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-4 overflow-x-auto">
          {navLinks.map(l => (
            <Link key={l.to} to={l.to} className={`text-xs whitespace-nowrap transition-colors ${location.pathname === l.to ? "text-primary" : "text-muted-foreground hover:text-primary"}`}>{l.label}</Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {/* Global Smart Search */}
          {user && (
            <div ref={searchRef} className="relative hidden lg:block">
              <div className="flex items-center gap-2 glass-card px-3 py-1.5 rounded-lg">
                <Search className="w-4 h-4 text-muted-foreground" />
                <input placeholder="Search..." value={searchQuery} onChange={e => handleSearch(e.target.value)} onFocus={() => setSearchFocused(true)} className="bg-transparent text-sm outline-none w-36 text-foreground placeholder:text-muted-foreground" />
              </div>
              <AnimatePresence>
                {searchFocused && searchResults.length > 0 && (
                  <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="absolute right-0 top-11 w-72 glass-card rounded-xl p-3 space-y-1">
                    {searchResults.map((item, i) => (
                      <button key={i} onClick={() => { navigate(item.to); setSearchQuery(""); setSearchFocused(false); setSearchResults([]); }} className="w-full text-left flex items-center justify-between px-3 py-2 rounded-lg hover:bg-muted/50 transition-colors">
                        <div>
                          <span className="text-sm text-foreground">{item.label}</span>
                          {item.description && <p className="text-[10px] text-muted-foreground truncate max-w-[180px]">{item.description}</p>}
                        </div>
                        <span className="text-xs text-muted-foreground">{item.category}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Notifications */}
          {user && (
            <div className="relative">
              <button onClick={() => setNotifOpen(!notifOpen)} className="p-2 rounded-lg hover:bg-muted transition-colors relative">
                <Bell className="w-5 h-5 text-muted-foreground" />
                {unreadCount > 0 && (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-destructive text-destructive-foreground text-[10px] flex items-center justify-center font-bold">
                    {unreadCount}
                  </motion.span>
                )}
              </button>
              <AnimatePresence>
                {notifOpen && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="absolute right-0 top-12 w-80 glass-card rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-foreground">Notifications</p>
                      <button onClick={markAllRead} className="text-xs text-primary hover:underline">Mark all read</button>
                    </div>
                    {notifItems.map((n) => (
                      <div key={n.id} className={`text-xs border-b border-border/30 pb-2 ${!readNotifs.has(n.id) ? "text-foreground" : "text-muted-foreground"}`}>
                        <div className="flex items-center gap-2 mb-0.5">
                          {n.severity === "high" && <AlertTriangle className="w-3 h-3 text-destructive" />}
                          {n.severity === "medium" && <TrendingUp className="w-3 h-3 text-warning" />}
                          {n.severity === "low" && <Info className="w-3 h-3 text-success" />}
                          <span className="font-medium">{n.text}</span>
                        </div>
                        <p className="text-muted-foreground ml-5">{n.desc}</p>
                        <span className="text-muted-foreground ml-5">{n.time}</span>
                      </div>
                    ))}
                    <Link to="/alerts" onClick={() => setNotifOpen(false)} className="block text-xs text-primary text-center hover:underline">View all alerts →</Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {user ? (
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground hidden sm:block">{user.name}</span>
              <span className="text-xs text-primary/70 hidden sm:block capitalize">({user.role})</span>
              <button onClick={logout} className="p-2 rounded-lg hover:bg-muted transition-colors">
                <LogOut className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="text-sm gradient-primary text-primary-foreground px-4 py-1.5 rounded-lg font-medium">Login</Link>
              <Link to="/signup" className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden sm:block">Sign Up</Link>
            </div>
          )}

          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="md:hidden overflow-hidden glass-card border-t border-border/30">
            <div className="p-4 space-y-3">
              {user && (
                <div className="flex items-center gap-2 glass-card px-3 py-2 rounded-lg mb-2">
                  <Search className="w-4 h-4 text-muted-foreground" />
                  <input placeholder="Search..." value={searchQuery} onChange={e => handleSearch(e.target.value)} className="bg-transparent text-sm outline-none w-full text-foreground placeholder:text-muted-foreground" />
                </div>
              )}
              {navLinks.map(l => (
                <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className={`block text-sm py-2 ${location.pathname === l.to ? "text-primary" : "text-muted-foreground hover:text-primary"}`}>{l.label}</Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
