import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { AlertService } from "@/services/AlertService";
import { AlertTriangle, Info, TrendingUp, Lightbulb, CheckCircle, MessageSquare, Send, Clock, ArrowUpDown, ChevronRight, RotateCcw } from "lucide-react";

type Alert = { id: string; title: string; description: string; severity: "high" | "medium" | "low"; timestamp: string; action: string; category: string; escalationLevel: number; expiresIn: string; status: string; };

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

const severityConfig = {
  high: { class: "severity-high", icon: AlertTriangle, badge: "HIGH", order: 0 },
  medium: { class: "severity-medium", icon: TrendingUp, badge: "MEDIUM", order: 1 },
  low: { class: "severity-low", icon: Info, badge: "LOW", order: 2 },
};

const departments = ["Sales", "Engineering", "Marketing", "HR", "Finance", "Operations"];

const Alerts = () => {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [resolved, setResolved] = useState<Set<string>>(new Set());
  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const [comments, setComments] = useState<Record<string, string[]>>({});
  const [commentInput, setCommentInput] = useState<Record<string, string>>({});
  const [expandedAlert, setExpandedAlert] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"severity" | "time">("severity");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "resolved">("all");

  useEffect(() => {
    AlertService.fetchAlerts().then(a => setAlerts(a));
    setResolved(new Set(AlertService.getResolvedIds()));
    setAssignments(AlertService.getAssignments());
    setComments(AlertService.getAllComments());
  }, []);

  const markResolved = useCallback((id: string) => {
    AlertService.markResolved(id);
    setResolved(prev => { const n = new Set(prev); n.add(id); return n; });
  }, []);

  const markUnresolved = useCallback((id: string) => {
    AlertService.markUnresolved(id);
    setResolved(prev => { const n = new Set(prev); n.delete(id); return n; });
  }, []);

  const assignDept = useCallback((id: string, dept: string) => {
    AlertService.assignDepartment(id, dept);
    setAssignments(prev => ({ ...prev, [id]: dept }));
  }, []);

  const addComment = useCallback((id: string) => {
    const text = commentInput[id]?.trim();
    if (!text) return;
    AlertService.addComment(id, text);
    setComments(prev => ({ ...prev, [id]: [...(prev[id] || []), text] }));
    setCommentInput(prev => ({ ...prev, [id]: "" }));
  }, [commentInput]);

  const sortedAlerts = AlertService.sortAlerts([...alerts], sortBy);

  const activeAlerts = sortedAlerts.filter(a => !resolved.has(a.id));
  const resolvedAlerts = sortedAlerts.filter(a => resolved.has(a.id));
  const displayAlerts = statusFilter === "active" ? activeAlerts : statusFilter === "resolved" ? resolvedAlerts : null;

  const renderAlert = (alert: Alert) => {
    const cfg = severityConfig[alert.severity];
    const Icon = cfg.icon;
    const isExpanded = expandedAlert === alert.id;
    const isResolved = resolved.has(alert.id);

    return (
      <motion.div key={alert.id} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className={`glass-card p-5 rounded-xl border ${cfg.class} ${isResolved ? "opacity-50" : ""}`}>
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div className="flex flex-col items-center gap-1">
            <Icon className="w-5 h-5 flex-shrink-0" />
            {alert.escalationLevel !== undefined && alert.escalationLevel > 0 && (
              <div className="flex gap-0.5">
                {Array.from({ length: alert.escalationLevel }).map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-destructive" />
                ))}
              </div>
            )}
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`text-xs font-bold px-2 py-0.5 rounded ${cfg.class}`}>{cfg.badge}</span>
              <h3 className="text-sm font-semibold text-foreground">{alert.title}</h3>
              {isResolved && <span className="text-xs text-success flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Resolved</span>}
              {assignments[alert.id] && <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded">Assigned: {assignments[alert.id]}</span>}
              {alert.expiresIn && <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" /> Expires: {alert.expiresIn}</span>}
              <span className="text-xs text-muted-foreground ml-auto">{alert.timestamp}</span>
            </div>
            <p className="text-xs text-muted-foreground">{alert.description}</p>
            <div className="flex items-start gap-2 bg-muted/30 p-3 rounded-lg">
              <Lightbulb className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
              <p className="text-xs text-foreground"><span className="font-medium">Recommended Action:</span> {alert.action}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {!isResolved && (
                <button onClick={() => markResolved(alert.id)} className="text-xs text-success hover:underline flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" /> Mark Resolved
                </button>
              )}
              {isResolved && (
                <button onClick={() => markUnresolved(alert.id)} className="text-xs text-warning hover:underline flex items-center gap-1">
                  <RotateCcw className="w-3 h-3" /> Reopen
                </button>
              )}
              <select value={assignments[alert.id] || ""} onChange={e => assignDept(alert.id, e.target.value)} className="text-xs bg-muted/50 border border-border rounded px-2 py-1 text-foreground outline-none">
                <option value="">Assign to...</option>
                {departments.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
              <button onClick={() => setExpandedAlert(isExpanded ? null : alert.id)} className="text-xs text-primary hover:underline flex items-center gap-1">
                <MessageSquare className="w-3 h-3" /> {comments[alert.id]?.length || 0} Comments
              </button>
            </div>

            {isExpanded && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-2 space-y-2">
                {(comments[alert.id] || []).map((c, i) => (
                  <div key={i} className="text-xs text-muted-foreground bg-muted/20 p-2 rounded">{c}</div>
                ))}
                <div className="flex gap-2">
                  <input value={commentInput[alert.id] || ""} onChange={e => setCommentInput(prev => ({ ...prev, [alert.id]: e.target.value }))} placeholder="Add comment..." className="flex-1 text-xs bg-muted/50 border border-border rounded px-3 py-1.5 text-foreground outline-none focus:border-primary" onKeyDown={e => e.key === "Enter" && addComment(alert.id)} />
                  <button onClick={() => addComment(alert.id)} className="p-1.5 rounded bg-primary/20 hover:bg-primary/30 transition-colors">
                    <Send className="w-3 h-3 text-primary" />
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-10 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
          <h1 className="font-display text-2xl font-bold gradient-text">Early Warning Intelligence</h1>
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              {(["all", "active", "resolved"] as const).map(f => (
                <button key={f} onClick={() => setStatusFilter(f)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${statusFilter === f ? "gradient-primary text-primary-foreground" : "glass-card text-muted-foreground"}`}>
                  {f === "all" ? "All" : f === "active" ? "Active" : "Resolved"}
                </button>
              ))}
            </div>
            <button onClick={() => setSortBy(sortBy === "severity" ? "time" : "severity")} className="glass-card px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors">
              <ArrowUpDown className="w-3 h-3" /> Sort: {sortBy === "severity" ? "Priority" : "Time"}
            </button>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mb-8">AI-driven threat detection and strategic recommendations</p>

        {/* Alert Timeline */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="glass-card p-4 rounded-xl mb-8">
          <h3 className="font-display text-xs font-semibold text-muted-foreground mb-3">ALERT TIMELINE</h3>
          <div className="flex items-center gap-1 overflow-x-auto pb-2">
            {alerts.map((a, i) => (
              <div key={a.id} className="flex items-center gap-1 flex-shrink-0">
                <div className={`w-3 h-3 rounded-full ${a.severity === "high" ? "bg-destructive" : a.severity === "medium" ? "bg-warning" : "bg-success"} ${resolved.has(a.id) ? "opacity-30" : "animate-pulse"}`} title={a.title} />
                {i < alerts.length - 1 && <div className="w-8 h-px bg-border" />}
              </div>
            ))}
            <ChevronRight className="w-4 h-4 text-muted-foreground ml-2" />
          </div>
        </motion.div>

        {/* AI Insight Box */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="glass-card p-6 rounded-xl mb-8 gradient-border">
          <div className="flex items-start gap-3">
            <Lightbulb className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display text-sm font-semibold text-foreground mb-1">AI Insight Summary</h3>
              <p className="text-sm text-muted-foreground">Multiple correlated signals detected across Finance and HR departments. The convergence of rising financial volatility with declining workforce sentiment suggests a potential organizational stress event within the next 14-21 days. Immediate cross-functional leadership review recommended.</p>
            </div>
          </div>
        </motion.div>

        {/* Filtered or Split View */}
        {displayAlerts ? (
          <div className="mb-8">
            <h2 className="font-display text-base font-semibold text-foreground mb-4">{statusFilter === "active" ? "Active" : "Resolved"} Alerts ({displayAlerts.length})</h2>
            <div className="space-y-4">{displayAlerts.map(renderAlert)}</div>
          </div>
        ) : (
          <>
            {/* Active Alerts */}
            <div className="mb-8">
              <h2 className="font-display text-base font-semibold text-foreground mb-4">Active Alerts ({activeAlerts.length})</h2>
              <div className="space-y-4">{activeAlerts.map(renderAlert)}</div>
            </div>

            {/* Resolved */}
            {resolvedAlerts.length > 0 && (
              <div className="mb-8">
                <h2 className="font-display text-base font-semibold text-muted-foreground mb-4">Resolved ({resolvedAlerts.length})</h2>
                <div className="space-y-4">{resolvedAlerts.map(renderAlert)}</div>
              </div>
            )}
          </>
        )}

        <div className="flex justify-end">
          <button onClick={() => alert("Alert log exported (mock)")} className="glass-card-hover px-5 py-2 rounded-lg text-sm text-foreground flex items-center gap-2">
            <Send className="w-4 h-4" /> Export Alert Log
          </button>
        </div>
      </div>
    </div>
  );
};

export default Alerts;
