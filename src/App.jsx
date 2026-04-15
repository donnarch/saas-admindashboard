import { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { ToastProvider } from "@/providers/ToastProvider";
import ErrorBoundary from "@/components/feedback/ErrorBoundary";
import Preloader from "@/components/loaders/Preloader";
import AppRouter from "@/router/routes";

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  return (
    // ErrorBoundary catches any uncaught render errors across the whole app
    <ErrorBoundary>
      <ThemeProvider>
        <ToastProvider>
          <BrowserRouter>
            {/*
             * Preloader is shown on first mount only.
             * It renders above the app (z-50) and slides up on exit.
             * onComplete fires after the exit animation — then we hide it.
             */}
            {!preloaderDone && (
              <Preloader onComplete={() => setPreloaderDone(true)} />
            )}

            {/*
             * AppRouter renders behind the preloader during load,
             * then becomes fully visible once the preloader exits.
             */}
            <AppRouter />
          </BrowserRouter>
        </ToastProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
