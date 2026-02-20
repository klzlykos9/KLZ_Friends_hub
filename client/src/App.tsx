import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/Dashboard";
import CategoryPage from "@/pages/CategoryPage";
import { Navigation, MobileNav } from "@/components/Navigation";
import { AIAssistant } from "@/components/AIAssistant";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/category/:slug" component={CategoryPage} />
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background font-sans">
          {/* Desktop Sidebar */}
          <Navigation />
          
          {/* Main Content Area */}
          <main className="lg:ml-64 p-6 md:p-10 min-h-screen">
            <Router />
          </main>

          {/* Floating UI Elements */}
          <AIAssistant />
          <MobileNav />
          
          <Toaster />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
