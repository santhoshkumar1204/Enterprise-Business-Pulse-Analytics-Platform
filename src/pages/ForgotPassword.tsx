import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import GlowLogo from "@/components/GlowLogo";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Password reset requested for:", email);
    setSent(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background particle-bg px-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-8 rounded-2xl w-full max-w-md gradient-border">
        <div className="flex justify-center mb-6"><GlowLogo size="md" /></div>
        <h1 className="font-display text-2xl font-bold text-center mb-2 gradient-text">Reset Password</h1>
        {sent ? (
          <div className="text-center space-y-4">
            <p className="text-sm text-muted-foreground">If an account exists for {email}, a reset link has been sent.</p>
            <Link to="/login" className="text-primary text-sm hover:underline">Back to Login</Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Your email address" required className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition-colors" />
            <button type="submit" className="w-full gradient-primary text-primary-foreground py-3 rounded-lg font-semibold">Send Reset Link</button>
            <Link to="/login" className="block text-center text-xs text-primary hover:underline">Back to Login</Link>
          </form>
        )}
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
