import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { LevelUpProvider, useLevelUp } from "./hooks/use-level-up";

// Pages
import Home from "./pages/home";
import Onboarding from "./pages/onboarding";
import Roles from "./pages/roles";
import Profile from "./pages/profile";
import { useEffect } from "react";

const queryClient = new QueryClient();

// Route Guard component
function RouteGuard({ children }: { children: React.ReactNode }) {
  const { state, isLoaded } = useLevelUp();
  const [location, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoaded) return;

    if (!state.name && location !== '/onboarding') {
      setLocation('/onboarding');
    } else if (state.name && !state.role && location !== '/roles') {
      setLocation('/roles');
    } else if (state.name && state.role && (location === '/onboarding' || location === '/roles')) {
      setLocation('/');
    }
  }, [state.name, state.role, isLoaded, location, setLocation]);

  if (!isLoaded) {
    return <div className="min-h-screen bg-background flex items-center justify-center"><div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div></div>;
  }

  return <>{children}</>;
}

function Router() {
  return (
    <Switch>
      <Route path="/onboarding" component={Onboarding} />
      <Route path="/roles" component={Roles} />
      <Route path="/" component={Home} />
      <Route path="/profile" component={Profile} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <LevelUpProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <RouteGuard>
              <Router />
            </RouteGuard>
          </WouterRouter>
        </LevelUpProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
