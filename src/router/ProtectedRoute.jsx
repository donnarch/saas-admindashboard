import { Navigate, useLocation, Outlet } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { AUTH_TOKEN_KEY } from "@/constants";

export default function ProtectedRoute({ children }) {
  const location = useLocation();
  const token = localStorage.getItem(AUTH_TOKEN_KEY);

  if (!token) {
    // Redirect to login, preserve intended destination
    return (
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        <Navigate to="/login" state={{ from: location }} replace />
      </motion.div>
    );
  }

  // ✅ FIXED: If children exists, return children wrapped with animation
  // If no children (nested routes), return Outlet for nested route rendering
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="h-full w-full"
      >
        {children || <Outlet />}
      </motion.div>
    </AnimatePresence>
  );
}
