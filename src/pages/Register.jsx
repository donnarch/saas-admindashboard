import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Mail, Lock, Zap } from "lucide-react";
import {
  staggerContainerVariants,
  staggerItemVariants,
} from "@/utils/animations/variants";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useToast } from "@/providers/ToastProvider";
import { AUTH_TOKEN_KEY, APP_NAME } from "@/constants";

export default function Register() {
  const navigate = useNavigate();
  const toast = useToast();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function validate() {
    const e = {};
    if (!form.name) e.name = "Full name is required.";
    if (!form.email) e.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email.";
    if (!form.password) e.password = "Password is required.";
    else if (form.password.length < 6) e.password = "Minimum 6 characters.";
    if (form.confirm !== form.password) e.confirm = "Passwords do not match.";
    return e;
  }

  async function handleSubmit() {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    localStorage.setItem(AUTH_TOKEN_KEY, "demo-token");
    toast.success("Account created!", "Welcome to " + APP_NAME);
    navigate("/");
    setLoading(false);
  }

  function field(key) {
    return {
      value: form[key],
      error: errors[key],
      onChange: (e) => {
        setForm((p) => ({ ...p, [key]: e.target.value }));
        setErrors((p) => ({ ...p, [key]: "" }));
      },
    };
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
            Create account
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Get started with {APP_NAME} today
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
            label="Full name"
            placeholder="Alex Morrison"
            iconLeft={<User size={15} />}
            {...field("name")}
          />
          <Input
            label="Email address"
            type="email"
            placeholder="you@company.com"
            iconLeft={<Mail size={15} />}
            {...field("email")}
          />
          <Input
            label="Password"
            type="password"
            placeholder="Min. 6 characters"
            iconLeft={<Lock size={15} />}
            {...field("password")}
          />
          <Input
            label="Confirm password"
            type="password"
            placeholder="••••••••"
            iconLeft={<Lock size={15} />}
            {...field("confirm")}
          />

          <Button
            variant="primary"
            size="lg"
            fullWidth
            loading={loading}
            onClick={handleSubmit}
          >
            Create account
          </Button>

          <p className="text-xs text-center text-neutral-400 dark:text-neutral-500 pt-1">
            By signing up you agree to our{" "}
            <span className="text-indigo-500 cursor-pointer">Terms</span> and{" "}
            <span className="text-indigo-500 cursor-pointer">
              Privacy Policy
            </span>
            .
          </p>
        </motion.div>

        {/* Login link */}
        <motion.p
          variants={staggerItemVariants}
          className="text-center text-sm text-neutral-500 dark:text-neutral-400 mt-5"
        >
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-indigo-500 hover:text-indigo-600 font-medium
                       transition-colors duration-150"
          >
            Sign in
          </Link>
        </motion.p>
      </motion.div>
    </div>
  );
}
