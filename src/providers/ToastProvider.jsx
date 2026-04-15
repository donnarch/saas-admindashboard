import { createContext, useCallback, useContext, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle, XCircle, AlertTriangle, Info, X } from "lucide-react";
import { TOAST_TYPE, TOAST_DURATION } from "@/constants";

// ─── Context ──────────────────────────────────────────────────────────────
const ToastContext = createContext(null);

// ─── Config ───────────────────────────────────────────────────────────────
const toastConfig = {
  [TOAST_TYPE.SUCCESS]: {
    icon: CheckCircle,
    className: "border-emerald-200 dark:border-emerald-800/60",
    iconClass: "text-emerald-500",
    barClass: "bg-emerald-500",
  },
  [TOAST_TYPE.ERROR]: {
    icon: XCircle,
    className: "border-red-200 dark:border-red-800/60",
    iconClass: "text-red-500",
    barClass: "bg-red-500",
  },
  [TOAST_TYPE.WARNING]: {
    icon: AlertTriangle,
    className: "border-amber-200 dark:border-amber-800/60",
    iconClass: "text-amber-500",
    barClass: "bg-amber-500",
  },
  [TOAST_TYPE.INFO]: {
    icon: Info,
    className: "border-blue-200 dark:border-blue-800/60",
    iconClass: "text-blue-500",
    barClass: "bg-blue-500",
  },
};

// ─── Single toast component ────────────────────────────────────────────────
function Toast({ toast, onDismiss }) {
  const config = toastConfig[toast.type] || toastConfig[TOAST_TYPE.INFO];
  const Icon = config.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95, transition: { duration: 0.2 } }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={[
        "relative flex items-start gap-3 w-80 max-w-[calc(100vw-2rem)]",
        "rounded-xl border px-4 py-3.5 shadow-lg overflow-hidden",
        "bg-white dark:bg-[(--color-surface-raised)]",
        config.className,
      ].join(" ")}
    >
      {/* Icon */}
      <Icon size={18} className={`mt-0.5 shrink-0 ${config.iconClass}`} />

      {/* Content */}
      <div className="flex-1 min-w-0">
        {toast.title && (
          <p className="text-sm font-600 text-[(--color-text-primary)] leading-snug">
            {toast.title}
          </p>
        )}
        {toast.message && (
          <p className="text-sm text-[(--color-text-secondary)] mt-0.5 leading-snug">
            {toast.message}
          </p>
        )}
      </div>

      {/* Dismiss */}
      <button
        onClick={() => onDismiss(toast.id)}
        className="shrink-0 mt-0.5 rounded-md p-0.5 text-[(--color-text-muted)]
                    hover:text-[(--color-text-primary)] hover:bg-[var(--color -surface-overlay)]
                   transition-colors duration-150"
      >
        <X size={14} />
      </button>

      {/* Progress bar */}
      <motion.div
        className={`absolute bottom-0 left-0 h-0.5 ${config.barClass}`}
        initial={{ width: "100%" }}
        animate={{ width: "0%" }}
        transition={{
          duration: (toast.duration || TOAST_DURATION) / 1000,
          ease: "linear",
        }}
      />
    </motion.div>
  );
}

// ─── Provider ─────────────────────────────────────────────────────────────
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    ({ type = TOAST_TYPE.INFO, title, message, duration = TOAST_DURATION }) => {
      const id = `toast_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

      setToasts((prev) => [...prev, { id, type, title, message, duration }]);

      // Auto-dismiss
      setTimeout(() => dismiss(id), duration);

      return id;
    },
    [dismiss],
  );

  // Convenience methods
  toast.success = (title, message, opts) =>
    toast({ type: TOAST_TYPE.SUCCESS, title, message, ...opts });
  toast.error = (title, message, opts) =>
    toast({ type: TOAST_TYPE.ERROR, title, message, ...opts });
  toast.warning = (title, message, opts) =>
    toast({ type: TOAST_TYPE.WARNING, title, message, ...opts });
  toast.info = (title, message, opts) =>
    toast({ type: TOAST_TYPE.INFO, title, message, ...opts });

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}

      {/* Toast container */}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="fixed bottom-6 right-6 z-[var(--z-toast) ] flex flex-col gap-2.5
                   pointer-events-none"
      >
        <AnimatePresence mode="popLayout">
          {toasts.map((t) => (
            <div key={t.id} className="pointer-events-auto">
              <Toast toast={t} onDismiss={dismiss} />
            </div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx.toast;
}
