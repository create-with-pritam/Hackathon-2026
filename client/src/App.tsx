import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Rounds from "@/pages/Rounds";
import Prizes from "@/pages/Prizes";
import Register from "@/pages/Register";
import Organizers from "@/pages/Organizers";
import Contact from "@/pages/Contact";
import Submissions from "@/pages/Submissions";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/rounds" component={Rounds} />
      <Route path="/prizes" component={Prizes} />
      <Route path="/register" component={Register} />
      <Route path="/organizers" component={Organizers} />
      <Route path="/contact" component={Contact} />
      <Route path="/submissions" component={Submissions} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1">
            <Router />
          </main>
          <Footer />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
