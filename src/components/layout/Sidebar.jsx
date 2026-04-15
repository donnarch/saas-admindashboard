import { useLocation, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { PanelLeftClose, PanelLeftOpen, Zap } from "lucide-react";
import { navLinks } from "@/config/navigation";
import { APP_NAME } from "@/constants";
import Tooltip from "@/components/feedback/Tooltip";
import {
  sidebarVariants,
  sidebarLabelVariants,
} from "@/utils/animations/variants";

// ─── Nav item ─────────────────────────────────────────────────────────────
function NavItem({ link, collapsed }) {
  const location = useLocation();
  const isActive =
    location.pathname === link.path ||
    (link.path !== "/" && location.pathname.startsWith(link.path));
  const Icon = link.icon;

  const inner = (
    <NavLink
      to={link.path}
      className="group relative flex items-center gap-3 px-3 py-2.5 rounded-xl
                 transition-colors duration-150 w-full no-underline"
      style={{ textDecoration: "none" }}
    >
      {/* Active background */}
      {isActive && (
        <motion.div
          layoutId="sidebar-active-bg"
          className="absolute inset-0 rounded-xl bg-indigo-50 dark:bg-indigo-500/10"
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        />
      )}

      {/* Active left indicator */}
      {isActive && (
        <motion.div
          layoutId="sidebar-active-bar"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5
                     rounded-r-full bg-indigo-500"
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        />
      )}

      {/* Icon */}
      <motion.span
        whileHover={{ scale: 1.12 }}
        transition={{ duration: 0.2 }}
        className={[
          "relative shrink-0 transition-colors duration-150",
          isActive
            ? "text-indigo-600 dark:text-indigo-400"
            : "text-neutral-400 dark:text-neutral-500 group-hover:text-neutral-600 dark:group-hover:text-neutral-300",
        ].join(" ")}
      >
        <Icon size={18} strokeWidth={isActive ? 2.2 : 1.8} />
      </motion.span>

      {/* Label */}
      <motion.span
        variants={sidebarLabelVariants}
        animate={collapsed ? "collapsed" : "expanded"}
        className={[
          "relative text-sm font-medium truncate",
          isActive
            ? "text-indigo-600 dark:text-indigo-400"
            : "text-neutral-600 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-neutral-200",
        ].join(" ")}
      >
        {link.label}
      </motion.span>
    </NavLink>
  );

  if (collapsed) {
    return (
      <Tooltip content={link.label} position="right" delay={200}>
        {inner}
      </Tooltip>
    );
  }

  return inner;
}

// ─── Sidebar ──────────────────────────────────────────────────────────────
export default function Sidebar({ collapsed, onToggle }) {
  return (
    <motion.aside
      variants={sidebarVariants}
      animate={collapsed ? "collapsed" : "expanded"}
      className="fixed top-0 left-0 h-full z-20 flex flex-col
                 bg-white dark:bg-neutral-950
                 border-r border-neutral-200 dark:border-neutral-800
                 overflow-hidden"
    >
      {/* Logo */}
      <div
        className="flex items-center gap-3 px-3 h-16 shrink-0
                      border-b border-neutral-100 dark:border-neutral-800"
      >
        {/* Icon mark */}
        <div
          className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center
                        justify-center shrink-0 shadow-sm shadow-indigo-500/30"
        >
          <Zap size={16} className="text-white" fill="white" />
        </div>

        {/* App name */}
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-base font-bold text-neutral-900 dark:text-white
                         tracking-tight whitespace-nowrap overflow-hidden"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {APP_NAME}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto overflow-x-hidden">
        {navLinks.map((link) => (
          <NavItem key={link.id} link={link} collapsed={collapsed} />
        ))}
      </nav>

      {/* Collapse toggle */}
      <div className="px-2 pb-4 shrink-0 border-t border-neutral-100 dark:border-neutral-800 pt-3">
        <Tooltip
          content={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          position="right"
          delay={300}
        >
          <button
            onClick={onToggle}
            className="flex items-center justify-center w-full h-9 rounded-xl
                       text-neutral-400 dark:text-neutral-500
                       hover:text-neutral-700 dark:hover:text-neutral-300
                       hover:bg-neutral-100 dark:hover:bg-neutral-800
                       transition-colors duration-150"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <PanelLeftOpen size={18} />
            ) : (
              <PanelLeftClose size={18} />
            )}
          </button>
        </Tooltip>
      </div>
    </motion.aside>
  );
}
