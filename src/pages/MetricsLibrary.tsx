import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { DataService } from "@/services/DataService";
import { BookOpen, Search } from "lucide-react";
import platformFeatures from "@/assets/platform-features.png";

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

const categoryColors: Record<string, string> = {
  Core: "bg-primary/20 text-primary",
  Risk: "bg-destructive/20 text-destructive",
  Operations: "bg-accent/20 text-accent",
  People: "bg-secondary/20 text-secondary",
  Customer: "bg-warning/20 text-warning",
  Finance: "bg-success/20 text-success",
  Governance: "bg-muted text-muted-foreground",
};

const MetricsLibrary = () => {
  const [metrics, setMetrics] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    DataService.fetchMetricsLibrary().then(m => setMetrics(m));
  }, []);

  const categories = [...new Set(metrics.map(m => m.category))];
  const filtered = metrics.filter(m =>
    (selectedCategory ? m.category === selectedCategory : true) &&
    (search ? m.name.toLowerCase().includes(search.toLowerCase()) || m.description.toLowerCase().includes(search.toLowerCase()) : true)
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-10 px-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="w-6 h-6 text-primary" />
          <h1 className="font-display text-2xl font-bold gradient-text">Metrics Library</h1>
        </div>
        <p className="text-sm text-muted-foreground mb-6">All tracked KPIs with data sources and calculation logic</p>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="mb-8 relative rounded-2xl overflow-hidden glow-border">
          <img src={platformFeatures} alt="Platform Capabilities" className="w-full h-48 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent flex items-center px-8">
            <div>
              <h2 className="font-display text-lg font-bold text-foreground">Full Metrics Catalog</h2>
              <p className="text-xs text-muted-foreground mt-1">Browse, search, and understand every KPI powering your analytics</p>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex items-center gap-2 glass-card px-3 py-2 rounded-lg flex-1">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search metrics..." className="bg-transparent text-sm outline-none w-full text-foreground placeholder:text-muted-foreground" />
          </div>
          <div className="flex gap-2 flex-wrap">
            <button onClick={() => setSelectedCategory(null)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${!selectedCategory ? "gradient-primary text-primary-foreground" : "glass-card text-muted-foreground"}`}>All</button>
            {categories.map(c => (
              <button key={c} onClick={() => setSelectedCategory(c)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${selectedCategory === c ? "gradient-primary text-primary-foreground" : "glass-card text-muted-foreground"}`}>{c}</button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {filtered.map((m, i) => (
            <motion.div key={m.id} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="glass-card-hover p-5 rounded-xl gradient-border">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-sm font-semibold text-foreground">{m.name}</h3>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${categoryColors[m.category] || "bg-muted text-muted-foreground"}`}>{m.category}</span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">{m.description}</p>
              <div className="space-y-1">
                <div className="flex gap-2 text-xs">
                  <span className="text-muted-foreground">Source:</span>
                  <span className="text-foreground">{m.source}</span>
                </div>
                <div className="flex gap-2 text-xs">
                  <span className="text-muted-foreground">Formula:</span>
                  <code className="text-accent font-mono text-[11px] bg-muted/50 px-1.5 py-0.5 rounded">{m.formula}</code>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MetricsLibrary;
