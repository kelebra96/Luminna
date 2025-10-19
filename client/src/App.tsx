import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import About from "./pages/About";
import Collections from "./pages/Collections";
import Products from "./pages/Products";
import Contact from "./pages/Contact";
import Wholesale from "./pages/Wholesale";
import SafetyGuide from "./pages/SafetyGuide";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/sobre"} component={About} />
      <Route path={"/colecoes"} component={Collections} />
      <Route path={"/produtos"} component={Products} />
      <Route path={"/contato"} component={Contact} />
      <Route path={"/atacado"} component={Wholesale} />
      <Route path={"/cuidados"} component={SafetyGuide} />
      <Route path={"/privacidade"} component={Privacy} />
      <Route path={"/termos"} component={Terms} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
