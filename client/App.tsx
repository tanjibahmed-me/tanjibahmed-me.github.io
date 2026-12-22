import { ThemeProvider } from "next-themes";
import { Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Academics from "./pages/Academics";
import NotFound from "./pages/NotFound";

export const App = () => (
  <ThemeProvider
    attribute="class"
    defaultTheme="system"
    disableTransitionOnChange
  >
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/academics" element={<Academics />} />
      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </ThemeProvider>
);
