import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { LevelUpProvider, useLevelUp } from "./hooks/use-level-up";

// Pages
import Home from "./pages/home";
import Onboarding from "./pages/onboarding";
import RolesSetup from "./pages/roles-setup";
import Roles from "./pages/roles";
import Missions from "./pages/missions";
import Progress from "./pages/progress";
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
    } else if (state.name && state.selectedRoles.length === 0 && location !== '/roles-setup') {
      setLocation('/roles-setup');
    } else if (state.name && state.selectedRoles.length > 0 && (location === '/onboarding' || location === '/roles-setup')) {
      setLocation('/');
    }
  }, [state.name, state.selectedRoles.length, isLoaded, location, setLocation]);

  if (!isLoaded) {
    return <div className="min-h-screen bg-background flex items-center justify-center"><div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div></div>;
  }

  return <>{children}</>;
}

function Router() {
  return (
    <Switch>
      <Route path="/onboarding" component={Onboarding} />
      <Route path="/roles-setup" component={RolesSetup} />
      <Route path="/roles" component={Roles} />
      <Route path="/" component={Home} />
      <Route path="/missions" component={Missions} />
      <Route path="/progress" component={Progress} />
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
