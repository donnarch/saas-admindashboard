import { useState } from "react";
import { Search, UserPlus, SlidersHorizontal } from "lucide-react";
import { useUsers } from "../hooks/useUsers";
import UserTable from "../components/UserTable";
import PageTransition from "@/components/loaders/PageTransition";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { SelectDropdown } from "@/components/overlay/Dropdown";
import { ConfirmModal } from "@/components/overlay/Modal";
import { useToast } from "@/providers/ToastProvider";
import { USER_ROLE, USER_STATUS } from "@/constants";

export default function Users() {
  const toast = useToast();
  const {
    users,
    total,
    totalPages,
    loading,
    error,
    filters,
    updateFilter,
    deleteUser,
  } = useUsers();

  const [deleteId, setDeleteId] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  async function handleDelete() {
    setDeleteLoading(true);
    try {
      await deleteUser(deleteId);
      toast.success("User deleted", "The user has been removed.");
    } catch {
      toast.error("Error", "Failed to delete user. Try again.");
    } finally {
      setDeleteLoading(false);
      setDeleteId(null);
    }
  }

  const roleOptions = [
    { value: "", label: "All roles" },
    { value: USER_ROLE.ADMIN, label: "Admin" },
    { value: USER_ROLE.EDITOR, label: "Editor" },
    { value: USER_ROLE.VIEWER, label: "Viewer" },
  ];

  const statusOptions = [
    { value: "", label: "All statuses" },
    { value: USER_STATUS.ACTIVE, label: "Active" },
    { value: USER_STATUS.INACTIVE, label: "Inactive" },
    { value: USER_STATUS.PENDING, label: "Pending" },
  ];

  return (
    <PageTransition>
      {/* ── Header ──────────────────────────────────────────────── */}
      <div className="flex items-center justify-between gap-4 mb-7 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white tracking-tight">
            Users
          </h1>
          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            {total} total members across your workspace.
          </p>
        </div>
        <Button
          variant="primary"
          size="md"
          iconLeft={<UserPlus size={15} />}
          onClick={() =>
            toast.info("Coming soon", "User invite flow is coming soon.")
          }
        >
          Invite user
        </Button>
      </div>

      {/* ── Error ───────────────────────────────────────────────── */}
      {error && (
        <div
          className="mb-5 px-4 py-3 rounded-xl text-sm text-red-600 dark:text-red-400
                        bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
        >
          {error}
        </div>
      )}

      {/* ── Filters ─────────────────────────────────────────────── */}
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        <div className="flex-1 min-w-50 max-w-xs">
          <Input
            placeholder="Search users..."
            iconLeft={<Search size={15} />}
            value={filters.search}
            onChange={(e) => updateFilter("search", e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2">
          <SlidersHorizontal
            size={15}
            className="text-neutral-400 dark:text-neutral-500"
          />
          <SelectDropdown
            options={roleOptions}
            value={filters.role}
            onChange={(v) => updateFilter("role", v)}
            width="w-36"
          />
          <SelectDropdown
            options={statusOptions}
            value={filters.status}
            onChange={(v) => updateFilter("status", v)}
            width="w-36"
          />
        </div>
      </div>

      {/* ── Table ───────────────────────────────────────────────── */}
      <UserTable
        users={users}
        total={total}
        totalPages={totalPages}
        loading={loading}
        filters={filters}
        onFilterChange={updateFilter}
        onDelete={(id) => setDeleteId(id)}
      />

      {/* ── Confirm delete modal ─────────────────────────────────── */}
      <ConfirmModal
        open={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete user?"
        description="This will permanently remove the user and all their data. This action cannot be undone."
        confirmLabel="Delete user"
        loading={deleteLoading}
      />
    </PageTransition>
  );
}
