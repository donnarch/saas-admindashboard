import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock, Zap } from "lucide-react";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from "@/utils/animations/variants";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useToast } from "@/providers/ToastProvider";
import { AUTH_TOKEN_KEY, APP_NAME } from "@/constants";

export default function Login() {
  const navigate = useNavigate();
  const toast = useToast();

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function validate() {
    const e = {};
    if (!form.email) e.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email.";
    if (!form.password) e.password = "Password is required.";
    else if (form.password.length < 6) e.password = "Minimum 6 characters.";
    return e;
  }

  async function handleSubmit() {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }

    setLoading(true);
    // Simulate auth
    await new Promise((r) => setTimeout(r, 1200));
    localStorage.setItem(AUTH_TOKEN_KEY, "demo-token");
    toast.success("Welcome back!", "Redirecting to your dashboard.");
    navigate("/");
    setLoading(false);
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center
                    bg-neutral-50 dark:bg-neutral-950 p-4"
    >
      {/* Background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-100
                        rounded-full bg-indigo-500/5 dark:bg-indigo-500/8 blur-3xl"
        />
      </div>

      <motion.div
        variants={staggerContainerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-sm relative"
      >
        {/* Logo */}
        <motion.div
          variants={staggerItemVariants}
          className="flex flex-col items-center mb-8"
        >
          <div
            className="w-12 h-12 rounded-2xl bg-indigo-500 flex items-center
                          justify-center shadow-lg shadow-indigo-500/25 mb-4"
          >
            <Zap size={22} className="text-white" fill="white" />
          </div>
          <h1
            className="text-2xl font-bold text-neutral-900 dark:text-white tracking-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {APP_NAME}
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Sign in to your account
          </p>
        </motion.div>

        {/* Card */}
        <motion.div
          variants={staggerItemVariants}
          className="bg-white dark:bg-neutral-900
                     border border-neutral-200 dark:border-neutral-800
                     rounded-2xl shadow-sm p-7 space-y-4"
        >
          <Input
            label="Email address"
            type="email"
            placeholder="you@company.com"
            iconLeft={<Mail size={15} />}
            value={form.email}
            error={errors.email}
            onChange={(e) => {
              setForm((p) => ({ ...p, email: e.target.value }));
              setErrors((p) => ({ ...p, email: "" }));
            }}
          />

          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            iconLeft={<Lock size={15} />}
            value={form.password}
            error={errors.password}
            onChange={(e) => {
              setForm((p) => ({ ...p, password: e.target.value }));
              setErrors((p) => ({ ...p, password: "" }));
            }}
          />

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 cursor-pointer">
              <input type="checkbox" className="accent-indigo-500 rounded" />
              Remember me
            </label>
            <button
              className="text-sm text-indigo-500 hover:text-indigo-600
                               dark:text-indigo-400 dark:hover:text-indigo-300
                               transition-colors duration-150"
            >
              Forgot password?
            </button>
          </div>

          <Button
            variant="primary"
            size="lg"
            fullWidth
            loading={loading}
            onClick={handleSubmit}
          >
            Sign in
          </Button>

          {/* Demo hint */}
          <p className="text-xs text-center text-neutral-400 dark:text-neutral-500 pt-1">
            Use any email + 6 char password to demo
          </p>
        </motion.div>

        {/* Register link */}
        <motion.p
          variants={staggerItemVariants}
          className="text-center text-sm text-neutral-500 dark:text-neutral-400 mt-5"
        >
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-indigo-500 hover:text-indigo-600 font-medium
                       transition-colors duration-150"
          >
            Sign up
          </Link>
        </motion.p>
      </motion.div>
    </div>
  );
}
