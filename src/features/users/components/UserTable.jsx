import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  MoreHorizontal,
  Trash2,
  Shield,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  tableContainerVariants,
  tableRowVariants,
} from "@/utils/animations/variants";
import { StatusBadge, RoleBadge } from "@/components/ui/Badge";
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import Dropdown, {
  DropdownItem,
  DropdownDivider,
} from "@/components/overlay/Dropdown";
import { TableSkeleton } from "@/components/loaders/Skeleton";
import EmptyState from "@/components/feedback/EmptyState";

// ─── Sort icon ────────────────────────────────────────────────────────────
function SortIcon({ field, sortField, sortDir }) {
  if (sortField !== field)
    return (
      <ChevronsUpDown
        size={13}
        className="text-neutral-300 dark:text-neutral-600"
      />
    );
  return sortDir === "asc" ? (
    <ChevronUp size={13} className="text-indigo-500" />
  ) : (
    <ChevronDown size={13} className="text-indigo-500" />
  );
}

// ─── Th ───────────────────────────────────────────────────────────────────
function Th({ label, field, sortField, sortDir, onSort, className = "" }) {
  return (
    <th
      onClick={() => field && onSort(field)}
      className={[
        "px-4 py-3 text-left text-xs font-semibold tracking-wide",
        "text-neutral-500 dark:text-neutral-400",
        "border-b border-neutral-100 dark:border-neutral-800",
        field
          ? "cursor-pointer select-none hover:text-neutral-700 dark:hover:text-neutral-200"
          : "",
        className,
      ].join(" ")}
    >
      <div className="flex items-center gap-1">
        {label}
        {field && (
          <SortIcon field={field} sortField={sortField} sortDir={sortDir} />
        )}
      </div>
    </th>
  );
}

// ─── Pagination button ────────────────────────────────────────────────────
function PageBtn({ children, active, disabled, onClick }) {
  return (
    <motion.button
      whileHover={!disabled && !active ? { scale: 1.08 } : {}}
      whileTap={!disabled ? { scale: 0.94 } : {}}
      onClick={onClick}
      disabled={disabled}
      className={[
        "w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium",
        "transition-colors duration-150",
        active
          ? "bg-indigo-500 text-white shadow-sm"
          : disabled
            ? "text-neutral-300 dark:text-neutral-600 cursor-not-allowed"
            : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800",
      ].join(" ")}
    >
      {children}
    </motion.button>
  );
}

// ─── Table ────────────────────────────────────────────────────────────────
export default function UserTable({
  users = [],
  total = 0,
  totalPages = 1,
  loading = false,
  filters,
  onFilterChange,
  onDelete,
}) {
  const [sortField, setSortField] = useState("name");
  const [sortDir, setSortDir] = useState("asc");

  function handleSort(field) {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  }

  // Client-side sort on current page
  const sorted = [...users].sort((a, b) => {
    const av = a[sortField] || "";
    const bv = b[sortField] || "";
    const cmp = String(av).localeCompare(String(bv));
    return sortDir === "asc" ? cmp : -cmp;
  });

  if (loading) return <TableSkeleton rows={filters?.pageSize || 8} />;

  return (
    <div
      className="rounded-xl border border-neutral-200 dark:border-neutral-800
                    bg-white dark:bg-neutral-900 overflow-hidden"
    >
      {/* ── Table ──────────────────────────────────────────────── */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-160">
          <thead>
            <tr className="bg-neutral-50 dark:bg-neutral-800/50">
              <Th
                label="User"
                field="name"
                sortField={sortField}
                sortDir={sortDir}
                onSort={handleSort}
                className="pl-5"
              />
              <Th
                label="Role"
                field="role"
                sortField={sortField}
                sortDir={sortDir}
                onSort={handleSort}
              />
              <Th
                label="Status"
                field="status"
                sortField={sortField}
                sortDir={sortDir}
                onSort={handleSort}
              />
              <Th
                label="Joined"
                field="joinedAt"
                sortField={sortField}
                sortDir={sortDir}
                onSort={handleSort}
                className="hidden md:table-cell"
              />
              <Th label="" className="w-10 pr-4" />
            </tr>
          </thead>

          <AnimatePresence mode="wait">
            {sorted.length === 0 ? (
              <tbody>
                <tr>
                  <td colSpan={5}>
                    <EmptyState preset="search" size="sm" />
                  </td>
                </tr>
              </tbody>
            ) : (
              <motion.tbody
                key={filters?.page}
                variants={tableContainerVariants}
                initial="hidden"
                animate="visible"
              >
                {sorted.map((user) => (
                  <motion.tr
                    key={user.id}
                    variants={tableRowVariants}
                    className="group border-t border-neutral-100 dark:border-neutral-800
                               hover:bg-neutral-50 dark:hover:bg-neutral-800/50
                               transition-colors duration-150"
                  >
                    {/* User */}
                    <td className="px-4 pl-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <Avatar
                          initials={user.avatar}
                          name={user.name}
                          size="sm"
                          online={user.status === "active"}
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 truncate">
                            {user.name}
                          </p>
                          <p className="text-xs text-neutral-400 dark:text-neutral-500 truncate">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Role */}
                    <td className="px-4 py-3.5">
                      <RoleBadge role={user.role} />
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3.5">
                      <StatusBadge status={user.status} />
                    </td>

                    {/* Joined */}
                    <td className="px-4 py-3.5 hidden md:table-cell">
                      <span className="text-xs text-neutral-500 dark:text-neutral-400">
                        {new Date(user.joinedAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-4 pr-4 py-3.5">
                      <Dropdown
                        align="right"
                        width="w-44"
                        trigger={
                          <button
                            className="w-7 h-7 rounded-lg flex items-center justify-center
                                             text-neutral-400 opacity-0 group-hover:opacity-100
                                             hover:text-neutral-700 dark:hover:text-neutral-200
                                             hover:bg-neutral-100 dark:hover:bg-neutral-700
                                             transition-all duration-150"
                          >
                            <MoreHorizontal size={15} />
                          </button>
                        }
                      >
                        <DropdownItem icon={<Shield size={13} />}>
                          Change role
                        </DropdownItem>
                        <DropdownDivider />
                        <DropdownItem
                          icon={<Trash2 size={13} />}
                          danger
                          onClick={() => onDelete?.(user.id)}
                        >
                          Delete user
                        </DropdownItem>
                      </Dropdown>
                    </td>
                  </motion.tr>
                ))}
              </motion.tbody>
            )}
          </AnimatePresence>
        </table>
      </div>

      {/* ── Pagination ─────────────────────────────────────────── */}
      {totalPages > 1 && (
        <div
          className="flex items-center justify-between px-5 py-3.5
                        border-t border-neutral-100 dark:border-neutral-800"
        >
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Showing{" "}
            <span className="font-medium text-neutral-700 dark:text-neutral-300">
              {(filters.page - 1) * filters.pageSize + 1}–
              {Math.min(filters.page * filters.pageSize, total)}
            </span>{" "}
            of{" "}
            <span className="font-medium text-neutral-700 dark:text-neutral-300">
              {total}
            </span>
          </p>

          <div className="flex items-center gap-1">
            <PageBtn
              disabled={filters.page === 1}
              onClick={() => onFilterChange("page", filters.page - 1)}
            >
              <ChevronLeft size={14} />
            </PageBtn>

            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(
                (p) =>
                  p === 1 ||
                  p === totalPages ||
                  Math.abs(p - filters.page) <= 1,
              )
              .reduce((acc, p, i, arr) => {
                if (i > 0 && p - arr[i - 1] > 1) acc.push("...");
                acc.push(p);
                return acc;
              }, [])
              .map((p, i) =>
                p === "..." ? (
                  <span
                    key={`ellipsis-${i}`}
                    className="w-8 text-center text-xs text-neutral-400"
                  >
                    …
                  </span>
                ) : (
                  <PageBtn
                    key={p}
                    active={p === filters.page}
                    onClick={() => onFilterChange("page", p)}
                  >
                    {p}
                  </PageBtn>
                ),
              )}

            <PageBtn
              disabled={filters.page === totalPages}
              onClick={() => onFilterChange("page", filters.page + 1)}
            >
              <ChevronRight size={14} />
            </PageBtn>
          </div>
        </div>
      )}
    </div>
  );
}
