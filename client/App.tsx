import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ErrorBoundary from "@/components/ErrorBoundary";

// pages (keep your existing locations)
import Login from "@/pages/Login";
import AFLDashboard from "@/pages/AFLDashboard";
import PlayerPerformance from "@/pages/PlayerPerformance";
import CrowdMonitor from "@/pages/CrowdMonitor";
import Analytics from "@/pages/Analytics";
import Reports from "@/pages/Reports";
import ApiDiagnostics from "@/pages/ApiDiagnostics";
import ErrorDemo from "@/pages/ErrorDemo";
import Index from "@/pages/Index"; // ONLY for /stitch

// these two appear at client root in your tree
import NotFound from "@/pages/NotFound";
import NotAuthorized from "@/pages/NotAuthorized";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount: number, error: any) => {
        try {
          const status =
            typeof error === "object" && error
              ? (error as any).status
              : undefined;
          if (typeof status === "number" && status >= 400 && status < 500)
            return false;
          return failureCount < 3;
        } catch {
          return false;
        }
      },
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: (failureCount: number, error: any) => {
        try {
          const status =
            typeof error === "object" && error
              ? (error as any).status
              : undefined;
          if (typeof status === "number" && status >= 400 && status < 500)
            return false;
          return failureCount < 2;
        } catch {
          return false;
        }
      },
    },
  },
});

function ApiDiagnosticsGuard() {
  // Read either key and normalize
  const raw =
    localStorage.getItem("role") || localStorage.getItem("userRole") || "fan";

  const role = String(raw).trim().toUpperCase(); // "ADMIN" | "COACH" | "FAN"
  return role === "ADMIN" ? <ApiDiagnostics /> : <NotAuthorized />;
}

export default function App() {
  return (
    <ErrorBoundary
      onError={(error, info) => {
        console.error("Global error caught:", error, info);
      }}
    >
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Login is the landing page */}
              <Route path="/" element={<Login />} />
              <Route path="/login" element={<Login />} />

              {/* Dashboard & app routes */}
              <Route path="/home" element={<AFLDashboard />} />
              <Route path="/afl-dashboard" element={<AFLDashboard />} />
              <Route
                path="/player-performance"
                element={<PlayerPerformance />}
              />
              <Route path="/crowd-monitor" element={<CrowdMonitor />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/reports" element={<Reports />} />
              <Route
                path="/api-diagnostics"
                element={<ApiDiagnosticsGuard />}
              />
              <Route path="/error-demo" element={<ErrorDemo />} />

              {/* Your Stitch demo lives here, not as the landing page */}
              <Route path="/stitch" element={<Index />} />

              <Route path="/not-authorized" element={<NotAuthorized />} />

              {/* Catch-all */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
