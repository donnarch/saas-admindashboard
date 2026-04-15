import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import ProtectedRoute from "./ProtectedRoute";
import Layout from "@/components/layout/Layout";
import { StatCardSkeleton, TableSkeleton } from "@/components/loaders/Skeleton";

// ─── Lazy-loaded pages ────────────────────────────────────────────────────
const Dashboard = lazy(() => import("@/features/dashboard/pages/Dashboard"));
const Analytics = lazy(() => import("@/features/analytics/pages/Analytics"));
const Users = lazy(() => import("@/features/users/pages/Users"));
const Settings = lazy(() => import("@/features/settings/pages/Settings"));
const Login = lazy(() => import("@/pages/Login"));
const Register = lazy(() => import("@/pages/Register"));
const NotFound = lazy(() => import("@/pages/NotFound"));

// ─── Enhanced Dashboard Fallback with Crazy Loading Animation ─────────────
function DashboardFallback() {
  return (
    <div className="space-y-6 pt-2">
      {/* Animated loading header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-6"
      >
        <div
          className="h-8 w-48 bg-linear-to-r from-slate-200 via-slate-300 to-slate-200 
                     dark:from-slate-800 dark:via-slate-700 dark:to-slate-800
                     rounded-lg animate-shimmer bg-position-[200%_100%]"
        />
      </motion.div>

      {/* Stat cards skeleton grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: i * 0.05,
              duration: 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <StatCardSkeleton />
          </motion.div>
        ))}
      </div>

      {/* Chart skeleton */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 md:mt-8"
      >
        <div
          className="h-64 md:h-80 w-full bg-slate-100 dark:bg-slate-800/50 rounded-2xl 
                     animate-pulse overflow-hidden relative"
        >
          <div
            className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent 
                       dark:via-white/5 animate-shimmer"
          />
        </div>
      </motion.div>

      {/* Table skeleton */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 md:mt-8"
      >
        <TableSkeleton rows={5} />
      </motion.div>
    </div>
  );
}

// ─── Enhanced Auth Fallback with Multi-layer Spinner Animation ────────────
function AuthFallback() {
  return (
    <div
      className="min-h-screen flex items-center justify-center
                 bg-linear-to-br from-slate-50 via-white to-slate-100 
                 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        {/* Outer ring */}
        <div
          className="w-16 h-16 rounded-full border-2 border-indigo-200 dark:border-indigo-800
                     animate-spin"
        />
        {/* Inner ring - spins reverse */}
        <div
          className="absolute inset-2 rounded-full border-2 border-indigo-500 
                     border-t-transparent animate-spin"
          style={{ animationDirection: "reverse", animationDuration: "0.8s" }}
        />
        {/* Center pulsing dot */}
        <div
          className="absolute inset-[30%] rounded-full bg-linear-to-br from-indigo-500 to-purple-600
                     animate-pulse"
        />
      </motion.div>
    </div>
  );
}

// ─── Page Transition Variants ─────────────────────────────────────────────
const pageVariants = {
  initial: {
    opacity: 0,
    y: 12,
    scale: 0.98,
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    scale: 0.98,
    transition: {
      duration: 0.25,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ─── Router Component ─────────────────────────────────────────────────────
export default function AppRouter() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        {/* ── Public Routes ───────────────────────────────────────────────── */}
        <Route
          path="/login"
          element={
            <Suspense fallback={<AuthFallback />}>
              <motion.div
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="h-full w-full"
              >
                <Login />
              </motion.div>
            </Suspense>
          }
        />

        <Route
          path="/register"
          element={
            <Suspense fallback={<AuthFallback />}>
              <motion.div
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="h-full w-full"
              >
                <Register />
              </motion.div>
            </Suspense>
          }
        />

        {/* ── Protected Routes with Layout Wrapper ────────────────────────── */}
        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route
            path="/"
            element={
              <Suspense fallback={<DashboardFallback />}>
                <motion.div
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="h-full w-full"
                >
                  <Dashboard />
                </motion.div>
              </Suspense>
            }
          />

          <Route
            path="/analytics"
            element={
              <Suspense fallback={<DashboardFallback />}>
                <motion.div
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="h-full w-full"
                >
                  <Analytics />
                </motion.div>
              </Suspense>
            }
          />

          <Route
            path="/users"
            element={
              <Suspense fallback={<DashboardFallback />}>
                <motion.div
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="h-full w-full"
                >
                  <Users />
                </motion.div>
              </Suspense>
            }
          />

          <Route
            path="/settings"
            element={
              <Suspense fallback={<DashboardFallback />}>
                <motion.div
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="h-full w-full"
                >
                  <Settings />
                </motion.div>
              </Suspense>
            }
          />
        </Route>

        {/* ── 404 Not Found Route ─────────────────────────────────────────── */}
        <Route
          path="*"
          element={
            <Suspense fallback={<AuthFallback />}>
              <motion.div
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="h-full w-full"
              >
                <NotFound />
              </motion.div>
            </Suspense>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}
