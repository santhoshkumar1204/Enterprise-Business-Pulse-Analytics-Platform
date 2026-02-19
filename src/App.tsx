import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import ProtectedRoute from "./components/ProtectedRoute";

// Lazy loaded pages for performance
const Landing = lazy(() => import("./pages/Landing"));
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Alerts = lazy(() => import("./pages/Alerts"));
const Simulation = lazy(() => import("./pages/Simulation"));
const DataSources = lazy(() => import("./pages/DataSources"));
const Settings = lazy(() => import("./pages/Settings"));
const Scorecard = lazy(() => import("./pages/Scorecard"));
const MetricsLibrary = lazy(() => import("./pages/MetricsLibrary"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const SuspenseFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="flex flex-col items-center gap-3">
      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      <span className="text-sm text-muted-foreground">Loading...</span>
    </div>
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={<SuspenseFallback />}>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/alerts" element={<ProtectedRoute allowedRoles={["admin", "analyst", "executive"]}><Alerts /></ProtectedRoute>} />
            <Route path="/simulation" element={<ProtectedRoute allowedRoles={["admin"]}><Simulation /></ProtectedRoute>} />
            <Route path="/data-sources" element={<ProtectedRoute allowedRoles={["admin", "analyst"]}><DataSources /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute allowedRoles={["admin", "executive"]}><Settings /></ProtectedRoute>} />
            <Route path="/scorecard" element={<ProtectedRoute><Scorecard /></ProtectedRoute>} />
            <Route path="/metrics" element={<ProtectedRoute allowedRoles={["admin", "analyst"]}><MetricsLibrary /></ProtectedRoute>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
