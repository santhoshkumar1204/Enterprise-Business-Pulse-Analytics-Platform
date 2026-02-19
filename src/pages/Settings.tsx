import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/context/AuthContext";

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

const Settings = () => {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [notifications, setNotifications] = useState({ email: true, alerts: true, reports: false });
  const [alertThreshold, setAlertThreshold] = useState(70);
  const [saved, setSaved] = useState(false);
  const [defaultView, setDefaultView] = useState("overview");
  const [animationSpeed, setAnimationSpeed] = useState("normal");
  const [alertSensitivity, setAlertSensitivity] = useState("medium");
  const [compactMode, setCompactMode] = useState(false);

  const save = () => {
    updateProfile({ name, email });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-10 px-4 max-w-2xl mx-auto">
        <h1 className="font-display text-2xl font-bold gradient-text mb-8">Settings</h1>

        {/* Profile */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="glass-card p-6 rounded-xl mb-6">
          <h2 className="font-display text-base font-semibold text-foreground mb-4">Profile</h2>
          <div className="space-y-4">
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors" />
            <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Email" className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors" />
            {user && <div className="text-xs text-muted-foreground">Role: <span className="text-primary capitalize">{user.role}</span></div>}
          </div>
        </motion.div>

        {/* Dashboard Personalization */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="glass-card p-6 rounded-xl mb-6">
          <h2 className="font-display text-base font-semibold text-foreground mb-4">Dashboard Personalization</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-foreground mb-1 block">Default Dashboard View</label>
              <select value={defaultView} onChange={e => setDefaultView(e.target.value)} className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground outline-none focus:border-primary">
                <option value="overview">Full Overview</option>
                <option value="kpi">KPI Focus</option>
                <option value="alerts">Alerts Priority</option>
                <option value="charts">Charts Only</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-foreground mb-1 block">Chart Animation Speed</label>
              <select value={animationSpeed} onChange={e => setAnimationSpeed(e.target.value)} className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground outline-none focus:border-primary">
                <option value="slow">Slow</option>
                <option value="normal">Normal</option>
                <option value="fast">Fast</option>
                <option value="none">Disabled</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-foreground mb-1 block">Alert Sensitivity Level</label>
              <select value={alertSensitivity} onChange={e => setAlertSensitivity(e.target.value)} className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground outline-none focus:border-primary">
                <option value="low">Low — Only critical alerts</option>
                <option value="medium">Medium — Critical + Warnings</option>
                <option value="high">High — All alerts</option>
              </select>
            </div>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-foreground">Compact Mode</span>
              <button onClick={() => setCompactMode(!compactMode)} className={`w-10 h-5 rounded-full transition-colors relative ${compactMode ? "bg-primary" : "bg-muted"}`}>
                <span className="absolute top-0.5 w-4 h-4 rounded-full bg-foreground transition-transform" style={{ left: compactMode ? 22 : 2 }} />
              </button>
            </label>
          </div>
        </motion.div>

        {/* Notifications */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="glass-card p-6 rounded-xl mb-6">
          <h2 className="font-display text-base font-semibold text-foreground mb-4">Notifications</h2>
          {Object.entries(notifications).map(([key, val]) => (
            <label key={key} className="flex items-center justify-between py-2 cursor-pointer">
              <span className="text-sm text-foreground capitalize">{key} notifications</span>
              <button onClick={() => setNotifications({ ...notifications, [key]: !val })} className={`w-10 h-5 rounded-full transition-colors relative ${val ? "bg-primary" : "bg-muted"}`}>
                <span className="absolute top-0.5 w-4 h-4 rounded-full bg-foreground transition-transform" style={{ left: val ? 22 : 2 }} />
              </button>
            </label>
          ))}
        </motion.div>

        {/* Alert Threshold */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="glass-card p-6 rounded-xl mb-6">
          <h2 className="font-display text-base font-semibold text-foreground mb-4">Alert Threshold</h2>
          <div className="flex justify-between text-xs text-muted-foreground mb-2">
            <span>Trigger alerts when Pulse Score falls below:</span>
            <span className="text-primary font-medium">{alertThreshold}</span>
          </div>
          <input type="range" min={0} max={100} value={alertThreshold} onChange={e => setAlertThreshold(+e.target.value)} className="w-full" style={{ accentColor: "hsl(217 91% 60%)" }} />
        </motion.div>

        <button onClick={save} className="w-full gradient-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">
          {saved ? "✓ Saved!" : "Save Changes"}
        </button>
      </div>
    </div>
  );
};

export default Settings;
