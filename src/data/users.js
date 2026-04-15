import { USER_ROLE, USER_STATUS } from "@/constants";

// ─── Mock users ───────────────────────────────────────────────────────────
export const mockUsers = [
  {
    id: "u_01",
    name: "Alex Morrison",
    email: "alex.morrison@company.com",
    avatar: "AM",
    role: USER_ROLE.ADMIN,
    status: USER_STATUS.ACTIVE,
    joinedAt: "2023-01-12T09:00:00Z",
    lastSeen: "2024-06-10T14:32:00Z",
  },
  {
    id: "u_02",
    name: "Priya Sharma",
    email: "priya.sharma@company.com",
    avatar: "PS",
    role: USER_ROLE.EDITOR,
    status: USER_STATUS.ACTIVE,
    joinedAt: "2023-03-08T10:15:00Z",
    lastSeen: "2024-06-10T11:00:00Z",
  },
  {
    id: "u_03",
    name: "James O'Brien",
    email: "james.obrien@company.com",
    avatar: "JO",
    role: USER_ROLE.VIEWER,
    status: USER_STATUS.INACTIVE,
    joinedAt: "2023-04-21T08:30:00Z",
    lastSeen: "2024-05-01T09:45:00Z",
  },
  {
    id: "u_04",
    name: "Fatima Al-Rashid",
    email: "fatima.alrashid@company.com",
    avatar: "FA",
    role: USER_ROLE.EDITOR,
    status: USER_STATUS.ACTIVE,
    joinedAt: "2023-06-14T13:00:00Z",
    lastSeen: "2024-06-09T16:20:00Z",
  },
  {
    id: "u_05",
    name: "Carlos Mendes",
    email: "carlos.mendes@company.com",
    avatar: "CM",
    role: USER_ROLE.VIEWER,
    status: USER_STATUS.PENDING,
    joinedAt: "2024-01-03T07:45:00Z",
    lastSeen: null,
  },
  {
    id: "u_06",
    name: "Sophie Laurent",
    email: "sophie.laurent@company.com",
    avatar: "SL",
    role: USER_ROLE.ADMIN,
    status: USER_STATUS.ACTIVE,
    joinedAt: "2022-11-28T11:30:00Z",
    lastSeen: "2024-06-10T08:55:00Z",
  },
  {
    id: "u_07",
    name: "David Kim",
    email: "david.kim@company.com",
    avatar: "DK",
    role: USER_ROLE.EDITOR,
    status: USER_STATUS.ACTIVE,
    joinedAt: "2023-08-17T14:00:00Z",
    lastSeen: "2024-06-08T17:10:00Z",
  },
  {
    id: "u_08",
    name: "Aisha Nwosu",
    email: "aisha.nwosu@company.com",
    avatar: "AN",
    role: USER_ROLE.VIEWER,
    status: USER_STATUS.INACTIVE,
    joinedAt: "2023-09-05T09:20:00Z",
    lastSeen: "2024-04-15T12:00:00Z",
  },
  {
    id: "u_09",
    name: "Lucas Petrov",
    email: "lucas.petrov@company.com",
    avatar: "LP",
    role: USER_ROLE.EDITOR,
    status: USER_STATUS.PENDING,
    joinedAt: "2024-05-20T10:00:00Z",
    lastSeen: null,
  },
  {
    id: "u_10",
    name: "Nina Chen",
    email: "nina.chen@company.com",
    avatar: "NC",
    role: USER_ROLE.ADMIN,
    status: USER_STATUS.ACTIVE,
    joinedAt: "2022-07-19T15:45:00Z",
    lastSeen: "2024-06-10T13:00:00Z",
  },
  {
    id: "u_11",
    name: "Omar Hassan",
    email: "omar.hassan@company.com",
    avatar: "OH",
    role: USER_ROLE.VIEWER,
    status: USER_STATUS.ACTIVE,
    joinedAt: "2023-11-02T08:00:00Z",
    lastSeen: "2024-06-07T10:30:00Z",
  },
  {
    id: "u_12",
    name: "Elena Voronova",
    email: "elena.voronova@company.com",
    avatar: "EV",
    role: USER_ROLE.EDITOR,
    status: USER_STATUS.ACTIVE,
    joinedAt: "2023-12-15T12:30:00Z",
    lastSeen: "2024-06-10T09:15:00Z",
  },
  {
    id: "u_13",
    name: "Tyler Brooks",
    email: "tyler.brooks@company.com",
    avatar: "TB",
    role: USER_ROLE.VIEWER,
    status: USER_STATUS.PENDING,
    joinedAt: "2024-06-01T11:00:00Z",
    lastSeen: null,
  },
  {
    id: "u_14",
    name: "Mei Tanaka",
    email: "mei.tanaka@company.com",
    avatar: "MT",
    role: USER_ROLE.EDITOR,
    status: USER_STATUS.ACTIVE,
    joinedAt: "2023-02-27T09:45:00Z",
    lastSeen: "2024-06-09T14:50:00Z",
  },
  {
    id: "u_15",
    name: "Ryan Okafor",
    email: "ryan.okafor@company.com",
    avatar: "RO",
    role: USER_ROLE.VIEWER,
    status: USER_STATUS.INACTIVE,
    joinedAt: "2023-07-11T16:00:00Z",
    lastSeen: "2024-03-22T08:00:00Z",
  },
  {
    id: "u_16",
    name: "Isabel Ferreira",
    email: "isabel.ferreira@company.com",
    avatar: "IF",
    role: USER_ROLE.ADMIN,
    status: USER_STATUS.ACTIVE,
    joinedAt: "2022-09-05T10:30:00Z",
    lastSeen: "2024-06-10T12:40:00Z",
  },
];

// ─── Avatar color map ─────────────────────────────────────────────────────
// Deterministic color per initials — no random flicker on re-render
export const avatarColors = [
  {
    bg: "bg-violet-100  dark:bg-violet-900/40",
    text: "text-violet-700 dark:text-violet-300",
  },
  {
    bg: "bg-sky-100     dark:bg-sky-900/40",
    text: "text-sky-700    dark:text-sky-300",
  },
  {
    bg: "bg-emerald-100 dark:bg-emerald-900/40",
    text: "text-emerald-700 dark:text-emerald-300",
  },
  {
    bg: "bg-amber-100   dark:bg-amber-900/40",
    text: "text-amber-700  dark:text-amber-300",
  },
  {
    bg: "bg-rose-100    dark:bg-rose-900/40",
    text: "text-rose-700   dark:text-rose-300",
  },
  {
    bg: "bg-cyan-100    dark:bg-cyan-900/40",
    text: "text-cyan-700   dark:text-cyan-300",
  },
  {
    bg: "bg-fuchsia-100 dark:bg-fuchsia-900/40",
    text: "text-fuchsia-700 dark:text-fuchsia-300",
  },
  {
    bg: "bg-teal-100    dark:bg-teal-900/40",
    text: "text-teal-700   dark:text-teal-300",
  },
];

export const getAvatarColor = (initials = "") => {
  const index =
    (initials.charCodeAt(0) + (initials.charCodeAt(1) || 0)) %
    avatarColors.length;
  return avatarColors[index];
};
