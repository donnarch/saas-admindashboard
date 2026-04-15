import { LayoutDashboard, BarChart3, Users, Settings } from "lucide-react";

/**
 * Main sidebar navigation links.
 * To add a new page:
 * 1. Add an entry here
 * 2. Create the feature folder
 * 3. Add the route in router/routes.jsx
 */
export const navLinks = [
  {
    id: "dashboard",
    label: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    id: "analytics",
    label: "Analytics",
    path: "/analytics",
    icon: BarChart3,
  },
  {
    id: "users",
    label: "Users",
    path: "/users",
    icon: Users,
  },
  {
    id: "settings",
    label: "Settings",
    path: "/settings",
    icon: Settings,
  },
];
