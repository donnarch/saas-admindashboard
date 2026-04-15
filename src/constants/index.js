// ─── App ──────────────────────────────────────────────────────────────────
export const APP_NAME = "Dashify";
export const APP_VERSION = "1.0.0";

// ─── Theme ────────────────────────────────────────────────────────────────
export const THEME = {
  LIGHT: "light",
  DARK: "dark",
};

export const THEME_STORAGE_KEY = "dashify-theme";

// ─── Auth ─────────────────────────────────────────────────────────────────
export const AUTH_TOKEN_KEY = "dashify-token";

// ─── User roles ───────────────────────────────────────────────────────────
export const USER_ROLE = {
  ADMIN: "admin",
  EDITOR: "editor",
  VIEWER: "viewer",
};

export const USER_ROLE_LABEL = {
  [USER_ROLE.ADMIN]: "Admin",
  [USER_ROLE.EDITOR]: "Editor",
  [USER_ROLE.VIEWER]: "Viewer",
};

// ─── User status ──────────────────────────────────────────────────────────
export const USER_STATUS = {
  ACTIVE: "active",
  INACTIVE: "inactive",
  PENDING: "pending",
};

export const USER_STATUS_LABEL = {
  [USER_STATUS.ACTIVE]: "Active",
  [USER_STATUS.INACTIVE]: "Inactive",
  [USER_STATUS.PENDING]: "Pending",
};

// ─── Pagination ───────────────────────────────────────────────────────────
export const PAGE_SIZE_DEFAULT = 8;
export const PAGE_SIZE_OPTIONS = [8, 16, 32];

// ─── Toast ────────────────────────────────────────────────────────────────
export const TOAST_TYPE = {
  SUCCESS: "success",
  ERROR: "error",
  WARNING: "warning",
  INFO: "info",
};

export const TOAST_DURATION = 4000;

// ─── API ──────────────────────────────────────────────────────────────────
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://api.example.com";
export const API_TIMEOUT = 10_000;

// ─── Date formats ─────────────────────────────────────────────────────────
export const DATE_FORMAT = "MMM d, yyyy";
export const DATE_TIME_FORMAT = "MMM d, yyyy · h:mm a";
