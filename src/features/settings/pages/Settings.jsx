import PageTransition from "@/components/loaders/PageTransition";
import SettingsForm from "../components/SettingsForm";

export default function Settings() {
  return (
    <PageTransition>
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-neutral-900 dark:text-white tracking-tight">
          Settings
        </h1>
        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
          Manage your account, appearance, and notification preferences.
        </p>
      </div>

      <SettingsForm />
    </PageTransition>
  );
}
