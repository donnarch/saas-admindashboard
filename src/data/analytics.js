import { TrendingUp, Users, ShoppingCart, DollarSign } from "lucide-react";

// ─── Stat cards ───────────────────────────────────────────────────────────
export const mockStats = [
  {
    id: "revenue",
    label: "Total Revenue",
    value: 84320,
    prefix: "$",
    suffix: "",
    change: 12.5,
    trend: "up",
    icon: DollarSign,
    color: "brand",
    description: "vs last month",
  },
  {
    id: "users",
    label: "Active Users",
    value: 3842,
    prefix: "",
    suffix: "",
    change: 8.1,
    trend: "up",
    icon: Users,
    color: "sky",
    description: "vs last month",
  },
  {
    id: "orders",
    label: "New Orders",
    value: 1274,
    prefix: "",
    suffix: "",
    change: -3.2,
    trend: "down",
    icon: ShoppingCart,
    color: "amber",
    description: "vs last month",
  },
  {
    id: "growth",
    label: "Growth Rate",
    value: 24.8,
    prefix: "",
    suffix: "%",
    change: 4.6,
    trend: "up",
    icon: TrendingUp,
    color: "emerald",
    description: "vs last month",
  },
];

// ─── Revenue chart (12 months) ────────────────────────────────────────────
export const revenueData = [
  { label: "Jan", value: 42000, prev: 35000 },
  { label: "Feb", value: 48500, prev: 38000 },
  { label: "Mar", value: 45200, prev: 41000 },
  { label: "Apr", value: 53800, prev: 43500 },
  { label: "May", value: 61400, prev: 47000 },
  { label: "Jun", value: 58900, prev: 52000 },
  { label: "Jul", value: 67200, prev: 55000 },
  { label: "Aug", value: 72100, prev: 58000 },
  { label: "Sep", value: 69800, prev: 61000 },
  { label: "Oct", value: 78300, prev: 64500 },
  { label: "Nov", value: 82600, prev: 68000 },
  { label: "Dec", value: 84320, prev: 72000 },
];

// ─── Users over time (weekly) ─────────────────────────────────────────────
export const usersData = [
  { label: "Mon", value: 320, prev: 280 },
  { label: "Tue", value: 480, prev: 350 },
  { label: "Wed", value: 410, prev: 390 },
  { label: "Thu", value: 560, prev: 420 },
  { label: "Fri", value: 620, prev: 470 },
  { label: "Sat", value: 380, prev: 310 },
  { label: "Sun", value: 290, prev: 260 },
];

// ─── Conversion rate (last 6 months) ─────────────────────────────────────
export const conversionData = [
  { label: "Jul", value: 18.2, prev: 14.1 },
  { label: "Aug", value: 21.5, prev: 16.8 },
  { label: "Sep", value: 19.8, prev: 17.2 },
  { label: "Oct", value: 23.4, prev: 19.0 },
  { label: "Nov", value: 22.1, prev: 20.5 },
  { label: "Dec", value: 24.8, prev: 21.3 },
];

// ─── Traffic sources (bar chart) ──────────────────────────────────────────
export const trafficData = [
  { label: "Organic", value: 4280, color: "#6366f1" },
  { label: "Direct", value: 3140, color: "#22c55e" },
  { label: "Referral", value: 2060, color: "#f59e0b" },
  { label: "Social", value: 1840, color: "#3b82f6" },
  { label: "Email", value: 1230, color: "#ec4899" },
  { label: "Paid", value: 980, color: "#8b5cf6" },
];

// ─── Activity feed ────────────────────────────────────────────────────────
export const mockActivity = [
  {
    id: "a_01",
    user: "Alex Morrison",
    avatar: "AM",
    action: "created a new project",
    target: "Dashboard Redesign",
    time: "2 min ago",
    type: "create",
  },
  {
    id: "a_02",
    user: "Priya Sharma",
    avatar: "PS",
    action: "updated settings in",
    target: "Analytics Module",
    time: "18 min ago",
    type: "update",
  },
  {
    id: "a_03",
    user: "Sophie Laurent",
    avatar: "SL",
    action: "invited a new member to",
    target: "Team Workspace",
    time: "1 hr ago",
    type: "invite",
  },
  {
    id: "a_04",
    user: "David Kim",
    avatar: "DK",
    action: "resolved an issue in",
    target: "User Onboarding",
    time: "3 hr ago",
    type: "resolve",
  },
  {
    id: "a_05",
    user: "Nina Chen",
    avatar: "NC",
    action: "published a report for",
    target: "Q4 Revenue Analysis",
    time: "5 hr ago",
    type: "publish",
  },
  {
    id: "a_06",
    user: "Carlos Mendes",
    avatar: "CM",
    action: "commented on",
    target: "API Integration Docs",
    time: "Yesterday",
    type: "comment",
  },
];

// ─── Notifications ────────────────────────────────────────────────────────
export const mockNotifications = [
  {
    id: "n_01",
    title: "New user registered",
    body: "Carlos Mendes just signed up.",
    time: "2 min ago",
    read: false,
    type: "user",
  },
  {
    id: "n_02",
    title: "Revenue milestone",
    body: "You've crossed $80k this month!",
    time: "1 hr ago",
    read: false,
    type: "success",
  },
  {
    id: "n_03",
    title: "System update",
    body: "Scheduled maintenance at 2:00 AM.",
    time: "3 hr ago",
    read: true,
    type: "info",
  },
  {
    id: "n_04",
    title: "Report exported",
    body: "Q4 analysis is ready to download.",
    time: "Yesterday",
    read: true,
    type: "success",
  },
];

// ─── Top pages ────────────────────────────────────────────────────────────
export const topPages = [
  { page: "/dashboard", views: 12480, bounce: "24%", duration: "4m 12s" },
  { page: "/analytics", views: 8340, bounce: "31%", duration: "3m 45s" },
  { page: "/users", views: 6210, bounce: "28%", duration: "2m 58s" },
  { page: "/settings", views: 3890, bounce: "42%", duration: "1m 34s" },
  { page: "/login", views: 2740, bounce: "61%", duration: "0m 48s" },
];
