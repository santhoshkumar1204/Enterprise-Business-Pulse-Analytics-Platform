import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import GlowLogo from "@/components/GlowLogo";
import { useAuth } from "@/context/AuthContext";
import type { User } from "@/services/AuthService";

const roles: User["role"][] = ["admin", "executive", "analyst"];

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<User["role"]>("analyst");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { signup } = useAuth();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user: User = { name, email, password, role };
      const result = await signup(user);
      if (result.success) {
        navigate("/dashboard");
      } else {
        setError(result.message);
      }
    } catch {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background particle-bg px-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-8 rounded-2xl w-full max-w-md gradient-border">
        <div className="flex justify-center mb-6">
          <GlowLogo size="md" className="animate-pulse-glow" />
        </div>
        <h1 className="font-display text-2xl font-bold text-center mb-2 gradient-text">Create Account</h1>
        <p className="text-sm text-muted-foreground text-center mb-6">Join Synapse Intelligence</p>
        {error && <div className="bg-destructive/20 border border-destructive/50 text-destructive text-xs p-3 rounded-lg mb-4">{error}</div>}
        <form onSubmit={handleSignup} className="space-y-4">
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Full Name" required className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition-colors" />
          <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Email" required className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition-colors" />
          <input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Password" minLength={6} required className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition-colors" />
          <div>
            <label className="text-xs text-muted-foreground mb-2 block">Select Role</label>
            <div className="flex gap-2">
              {roles.map(r => (
                <button key={r} type="button" onClick={() => setRole(r)} className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all ${role === r ? "gradient-primary text-primary-foreground" : "bg-muted/50 text-muted-foreground hover:bg-muted"}`}>
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <button type="submit" disabled={loading} className="w-full gradient-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50">
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>
        <p className="mt-4 text-xs text-muted-foreground text-center">Already have an account? <Link to="/login" className="text-primary hover:underline">Sign In</Link></p>
      </motion.div>
    </div>
  );
};

export default Signup;
