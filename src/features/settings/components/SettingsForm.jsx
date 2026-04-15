import { useState } from "react";
import { motion } from "framer-motion";
import { User, Lock, Bell, Shield } from "lucide-react";
import {
  staggerContainerVariants,
  staggerItemVariants,
} from "@/utils/animations/variants";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/Card";
import Avatar from "@/components/ui/Avatar";
import ThemeToggle from "./ThemeToggle";
import { useToast } from "@/providers/ToastProvider";

// ─── Section wrapper ──────────────────────────────────────────────────────
function Section({ icon: Icon, title, description, children }) {
  return (
    <motion.div variants={staggerItemVariants}>
      <Card padding="md">
        <CardHeader border>
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-500/10
                            flex items-center justify-center text-indigo-500"
            >
              <Icon size={16} />
            </div>
            <div>
              <CardTitle>{title}</CardTitle>
              {description && (
                <CardDescription className="mt-0.5">
                  {description}
                </CardDescription>
              )}
            </div>
          </div>
        </CardHeader>
        {children}
      </Card>
    </motion.div>
  );
}

// ─── Toggle row ───────────────────────────────────────────────────────────
function ToggleRow({ label, description, checked, onChange }) {
  return (
    <div
      className="flex items-center justify-between gap-4 py-3
                    border-b border-neutral-100 dark:border-neutral-800 last:border-0"
    >
      <div>
        <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
          {label}
        </p>
        {description && (
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
            {description}
          </p>
        )}
      </div>

      {/* Toggle switch */}
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={[
          "relative w-10 h-5.5 rounded-full transition-colors duration-200 shrink-0",
          checked ? "bg-indigo-500" : "bg-neutral-200 dark:bg-neutral-700",
        ].join(" ")}
      >
        <motion.span
          animate={{ x: checked ? 20 : 2 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm"
        />
      </button>
    </div>
  );
}

// ─── Main form ────────────────────────────────────────────────────────────
export default function SettingsForm() {
  const toast = useToast();

  const [profile, setProfile] = useState({
    name: "Alex Morrison",
    email: "alex.morrison@company.com",
    role: "Administrator",
    timezone: "UTC+0 London",
  });

  const [notifications, setNotifications] = useState({
    emailDigest: true,
    productUpdates: true,
    securityAlerts: true,
    teamActivity: false,
    weeklyReport: true,
  });

  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSaving(false);
    toast.success("Settings saved", "Your changes have been applied.");
  }

  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-5 max-w-2xl"
    >
      {/* ── Profile ───────────────────────────────────────────── */}
      <Section
        icon={User}
        title="Profile"
        description="Update your personal information."
      >
        {/* Avatar row */}
        <div className="flex items-center gap-4 mb-5">
          <Avatar initials="AM" name="Alex Morrison" size="xl" online />
          <div>
            <Button variant="secondary" size="sm">
              Change photo
            </Button>
            <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-1.5">
              JPG, PNG or GIF — max 2MB
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Full name"
            value={profile.name}
            onChange={(e) =>
              setProfile((p) => ({ ...p, name: e.target.value }))
            }
          />
          <Input
            label="Email address"
            type="email"
            value={profile.email}
            onChange={(e) =>
              setProfile((p) => ({ ...p, email: e.target.value }))
            }
          />
          <Input
            label="Role"
            value={profile.role}
            disabled
            hint="Contact an admin to change your role."
          />
          <Input
            label="Timezone"
            value={profile.timezone}
            onChange={(e) =>
              setProfile((p) => ({ ...p, timezone: e.target.value }))
            }
          />
        </div>
      </Section>

      {/* ── Appearance ─────────────────────────────────────────── */}
      <Section
        icon={Shield}
        title="Appearance"
        description="Choose your preferred theme."
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
              Theme
            </p>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
              Select light, dark, or follow system preference.
            </p>
          </div>
          <ThemeToggle />
        </div>
      </Section>

      {/* ── Security ───────────────────────────────────────────── */}
      <Section
        icon={Lock}
        title="Security"
        description="Manage your password and 2FA."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Current password"
            type="password"
            placeholder="••••••••"
          />
          <Input label="New password" type="password" placeholder="••••••••" />
        </div>
        <div className="mt-4">
          <Button variant="secondary" size="sm">
            Update password
          </Button>
        </div>

        <div className="mt-5 pt-4 border-t border-neutral-100 dark:border-neutral-800">
          <ToggleRow
            label="Two-factor authentication"
            description="Add an extra layer of security to your account."
            checked={false}
            onChange={() =>
              toast.info("2FA", "Two-factor authentication setup coming soon.")
            }
          />
        </div>
      </Section>

      {/* ── Notifications ──────────────────────────────────────── */}
      <Section
        icon={Bell}
        title="Notifications"
        description="Control what emails you receive."
      >
        {Object.entries(notifications).map(([key, val]) => {
          const labels = {
            emailDigest: {
              label: "Daily email digest",
              desc: "A summary of activity each morning.",
            },
            productUpdates: {
              label: "Product updates",
              desc: "New features and improvements.",
            },
            securityAlerts: {
              label: "Security alerts",
              desc: "Suspicious login attempts.",
            },
            teamActivity: {
              label: "Team activity",
              desc: "When teammates take actions.",
            },
            weeklyReport: {
              label: "Weekly performance report",
              desc: "Summary every Monday.",
            },
          };
          const info = labels[key];
          return (
            <ToggleRow
              key={key}
              label={info.label}
              description={info.desc}
              checked={val}
              onChange={(v) => setNotifications((p) => ({ ...p, [key]: v }))}
            />
          );
        })}
      </Section>

      {/* ── Save ───────────────────────────────────────────────── */}
      <div className="flex items-center justify-end gap-3 pt-2">
        <Button variant="ghost" size="md">
          Discard changes
        </Button>
        <Button
          variant="primary"
          size="md"
          loading={saving}
          onClick={handleSave}
        >
          Save changes
        </Button>
      </div>
    </motion.div>
  );
}
