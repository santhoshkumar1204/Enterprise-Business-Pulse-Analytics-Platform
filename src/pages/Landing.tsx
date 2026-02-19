import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Brain, Users, TrendingUp, Shield, Activity, Zap, ChevronDown } from "lucide-react";
import GlowLogo from "@/components/GlowLogo";
import forecastHero from "@/assets/forecast-hero.png";
import executiveRoundtable from "@/assets/executive-roundtable.png";
import howItWorksImg from "@/assets/how-it-works.png";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const features = [
  { icon: Users, title: "Workforce Sentiment Intelligence", desc: "Real-time employee pulse tracking across all departments" },
  { icon: TrendingUp, title: "Customer Behavior Tracking", desc: "Predictive analytics on customer lifecycle and churn" },
  { icon: Shield, title: "Financial Risk Monitoring", desc: "Multi-factor risk assessment with early warning signals" },
  { icon: Activity, title: "Operational Stability Metrics", desc: "End-to-end operational health scoring and trending" },
  { icon: Brain, title: "Predictive Scenario Engine", desc: "What-if simulation with confidence-banded forecasts" },
  { icon: Zap, title: "AI-Based Strategic Alerts", desc: "Intelligent alerts with recommended response actions" },
];

const steps = [
  { num: "01", title: "Connect Data Sources", desc: "Integrate ERP, CRM, HRMS and financial systems" },
  { num: "02", title: "AI Signal Processing", desc: "Machine learning engines analyze multi-signal data" },
  { num: "03", title: "Unified Analytics Dashboard", desc: "Executive-grade visualizations and pulse scoring" },
  { num: "04", title: "Strategic Alerts & Recommendations", desc: "Actionable insights delivered in real-time" },
];

const capabilities = [
  "Multi-signal Fusion Engine", "Enterprise Pulse Score", "Scenario Simulation Mode",
  "Early Warning Intelligence", "Department-wise Drilldown", "Export Reports (PDF/CSV)",
  "Role-Based Dashboards", "Smart Alert Engine", "Forecast Confidence Bands",
];

const faqs = [
  { q: "How is Pulse Score calculated?", a: "The Pulse Score is a composite metric derived from workforce sentiment, customer behavior, financial health, and operational stability data. Our AI weighs each factor dynamically based on your industry and historical patterns." },
  { q: "How secure is our data?", a: "All data is encrypted at rest and in transit using AES-256 and TLS 1.3. We maintain SOC 2 Type II compliance and support role-based access controls." },
  { q: "How do I connect data sources?", a: "Navigate to the Data Sources page and use our pre-built connectors for popular ERP, CRM, and HRMS systems. You can also upload CSV files or connect via REST API." },
  { q: "How are alerts triggered?", a: "Alerts are triggered when AI models detect anomalies, trend spikes, or threshold breaches in any monitored signal. Each alert includes severity scoring and recommended actions." },
];

const Landing = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const { user } = useAuth();

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Contact form submitted:", contactForm);
    setContactForm({ name: "", email: "", message: "" });
    alert("Thank you! We'll be in touch.");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Minimal Landing Navbar - no internal links */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/30">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3">
            <GlowLogo size="sm" />
            <span className="font-display text-lg font-bold gradient-text hidden sm:block">SYNAPSE</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm text-muted-foreground hover:text-primary transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-primary transition-colors">How It Works</a>
            <a href="#about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About</a>
            <a href="#contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact</a>
            <a href="#help" className="text-sm text-muted-foreground hover:text-primary transition-colors">Help</a>
          </div>
          <div className="flex items-center gap-2">
            {user ? (
              <Link to="/dashboard" className="text-sm gradient-primary text-primary-foreground px-4 py-1.5 rounded-lg font-medium">Go to Dashboard</Link>
            ) : (
              <>
                <Link to="/login" className="text-sm gradient-primary text-primary-foreground px-4 py-1.5 rounded-lg font-medium">Login</Link>
                <Link to="/signup" className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden sm:block">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-24 pb-20 overflow-hidden particle-bg">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <motion.div initial="hidden" animate="visible" variants={stagger} className="relative max-w-7xl mx-auto px-4 text-center">
          <motion.div variants={fadeUp} className="flex justify-center mb-8">
            <GlowLogo size="lg" className="animate-pulse-glow" />
          </motion.div>
          <motion.h1 variants={fadeUp} className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span className="gradient-text">Enterprise Intelligence.</span>
            <br />
            <span className="text-foreground">Unified Signals. Real-Time Decisions.</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
            Synapse fuses workforce, customer, financial, and operational data into one intelligent platform that predicts, alerts, and recommends.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-4">
            <Link to="/signup" className="gradient-primary text-primary-foreground px-8 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity">Get Started</Link>
            <Link to="/login" className="glass-card-hover px-8 py-3 rounded-xl font-semibold text-foreground">Sign In</Link>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-16 max-w-4xl mx-auto">
            <img src={forecastHero} alt="Forecast & Early Warning Intelligence" className="rounded-2xl glow-border w-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* What Synapse Does */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="font-display text-2xl sm:text-4xl font-bold text-center mb-4 gradient-text">What Synapse Does</motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">Six pillars of enterprise intelligence, unified in one platform.</motion.p>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div key={i} variants={fadeUp} className="glass-card-hover p-6 rounded-xl gradient-border">
                <f.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="font-display text-base font-semibold mb-2 text-foreground">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="font-display text-2xl sm:text-4xl font-bold text-center mb-12 gradient-text">How It Works</motion.h2>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-5xl mx-auto mb-12">
            <img src={howItWorksImg} alt="How Synapse Works" className="rounded-2xl w-full glow-border" />
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <motion.div key={i} variants={fadeUp} className="glass-card-hover p-6 rounded-xl text-center">
                <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold">{s.num}</div>
                <h3 className="font-display text-sm font-semibold mb-2 text-foreground">{s.title}</h3>
                <p className="text-xs text-muted-foreground">{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Platform Capabilities */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="font-display text-2xl sm:text-4xl font-bold text-center mb-12 gradient-text">Platform Capabilities</motion.h2>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {capabilities.map((c, i) => (
              <motion.div key={i} variants={fadeUp} className="glass-card-hover p-5 rounded-xl flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                <span className="text-sm text-foreground">{c}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="py-20 px-4 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="font-display text-2xl sm:text-4xl font-bold text-center mb-12 gradient-text">About Synapse</motion.h2>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <img src={executiveRoundtable} alt="Executive Analytics" className="rounded-2xl w-full glow-border" />
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">Synapse was built with a singular vision: to give enterprise leaders a unified, AI-powered intelligence platform that transforms fragmented signals into clear, actionable insights.</p>
              <p className="text-muted-foreground leading-relaxed">Our platform combines workforce analytics, customer intelligence, financial monitoring, and operational data into a single Pulse Score — enabling executives to make informed decisions with confidence.</p>
              <p className="text-sm font-semibold text-primary">Mission: Data-driven enterprise clarity for every decision-maker.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Us */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-xl mx-auto">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="font-display text-2xl sm:text-4xl font-bold text-center mb-8 gradient-text">Contact Us</motion.h2>
          <motion.form initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} onSubmit={handleContact} className="glass-card p-8 rounded-xl space-y-4">
            <input value={contactForm.name} onChange={e => setContactForm({ ...contactForm, name: e.target.value })} placeholder="Your Name" required className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition-colors" />
            <input value={contactForm.email} onChange={e => setContactForm({ ...contactForm, email: e.target.value })} type="email" placeholder="Your Email" required className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition-colors" />
            <textarea value={contactForm.message} onChange={e => setContactForm({ ...contactForm, message: e.target.value })} placeholder="Your Message" rows={4} required className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition-colors resize-none" />
            <button type="submit" className="w-full gradient-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">Send Message</button>
          </motion.form>
        </div>
      </section>

      {/* FAQ */}
      <section id="help" className="py-20 px-4 bg-muted/20">
        <div className="max-w-2xl mx-auto">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="font-display text-2xl sm:text-4xl font-bold text-center mb-8 gradient-text">Help & Documentation</motion.h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="glass-card rounded-xl overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left">
                  <span className="text-sm font-medium text-foreground">{f.q}</span>
                  <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && <div className="px-5 pb-5 text-sm text-muted-foreground">{f.a}</div>}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border/30">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <GlowLogo size="sm" />
            <span className="font-display text-sm gradient-text">SYNAPSE</span>
          </div>
          <p className="text-xs text-muted-foreground">© 2026 Synapse Intelligence Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
