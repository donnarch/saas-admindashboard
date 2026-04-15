import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  Search,
  Bell,
  Settings,
  LogOut,
  User,
  ChevronDown,
  Moon,
  Sun,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import Dropdown from "@/components/overlay/Dropdown";
import Tooltip from "@/components/feedback/Tooltip";
import { useTheme } from "@/providers/ThemeProvider";
import { APP_NAME } from "@/constants";

export default function Navbar({
  sidebarCollapsed,
  mobileMenuOpen,
  onMobileMenuToggle,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const sidebarW = sidebarCollapsed ? 80 : 256;

  return (
    <motion.header
      initial={false}
      animate={{
        left: !isMobile ? sidebarW : 0,
        width: `calc(100% - ${!isMobile ? sidebarW : 0}px)`,
      }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 right-0 z-20"
    >
      <div
        className={`
          relative px-4 sm:px-6 lg:px-8 py-3
          transition-all duration-300 ease-out
          ${
            scrolled
              ? "bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-700/50 shadow-sm"
              : "bg-transparent border-b border-transparent"
          }
        `}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Left section */}
          <div className="flex items-center gap-2 sm:gap-4 flex-1">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onMobileMenuToggle}
              className="md:hidden p-2 -ml-2 rounded-lg text-slate-600 dark:text-slate-400
                         hover:bg-slate-100 dark:hover:bg-slate-800 
                         transition-colors duration-150"
            >
              <Menu size={22} strokeWidth={1.8} />
            </motion.button>

            <span
              className="md:hidden text-base font-semibold bg-linear-to-r from-indigo-600 to-purple-600 
                           bg-clip-text text-transparent tracking-tight"
            >
              {APP_NAME}
            </span>

            {/* Search */}
            <motion.div
              animate={{
                width: searchFocused ? "100%" : "auto",
                maxWidth: searchFocused ? "100%" : "320px",
              }}
              className="relative hidden sm:block"
            >
              <div className="relative group">
                <Search
                  size={16}
                  className={`
                    absolute left-3 top-1/2 -translate-y-1/2 
                    transition-colors duration-200
                    ${
                      searchFocused
                        ? "text-indigo-500 dark:text-indigo-400"
                        : "text-slate-400 dark:text-slate-500 group-hover:text-slate-600"
                    }
                  `}
                />
                <input
                  type="search"
                  placeholder="Search anything..."
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                  className="w-full min-w-70 lg:min-w-[320px] h-9 pl-9 pr-4
                             text-sm bg-slate-50 dark:bg-slate-800/50
                             border border-slate-200 dark:border-slate-700
                             rounded-xl
                             placeholder:text-slate-400 dark:placeholder:text-slate-500
                             text-slate-900 dark:text-slate-100
                             focus:outline-none focus:ring-2 focus:ring-indigo-500/20 
                             focus:border-indigo-500
                             transition-all duration-200"
                />
              </div>
            </motion.div>
          </div>

          {/* Right section */}
          <div className="flex items-center gap-1 sm:gap-2">
            <Tooltip content="Notifications" position="bottom">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative p-2 rounded-lg
                           text-slate-600 dark:text-slate-400
                           hover:bg-slate-100 dark:hover:bg-slate-800
                           transition-colors duration-150"
              >
                <Bell size={20} strokeWidth={1.8} />
                <Badge count={3} className="absolute -top-0.5 -right-0.5" />
              </motion.button>
            </Tooltip>

            <Tooltip
              content={theme === "dark" ? "Light mode" : "Dark mode"}
              position="bottom"
            >
              <motion.button
                whileHover={{ scale: 1.05, rotate: 15 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleTheme}
                className="p-2 rounded-lg
                           text-slate-600 dark:text-slate-400
                           hover:bg-slate-100 dark:hover:bg-slate-800
                           transition-all duration-150"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={theme}
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 20, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
                  </motion.div>
                </AnimatePresence>
              </motion.button>
            </Tooltip>

            <Tooltip content="Settings" position="bottom">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate("/settings")}
                className="p-2 rounded-lg
                           text-slate-600 dark:text-slate-400
                           hover:bg-slate-100 dark:hover:bg-slate-800
                           transition-colors duration-150"
              >
                <Settings size={20} strokeWidth={1.8} />
              </motion.button>
            </Tooltip>

            {/* User dropdown */}
            <Dropdown
              trigger={
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-2 sm:gap-3 p-1.5 sm:px-3 sm:py-1.5
                             rounded-xl
                             hover:bg-slate-100 dark:hover:bg-slate-800
                             transition-all duration-150"
                >
                  <Avatar
                    src="https://ui-avatars.com/api/?name=Alex+Morgan&background=6366f1&color=fff"
                    alt="Alex Morgan"
                    size="sm"
                    status="online"
                  />
                  <div className="hidden lg:block text-left">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white leading-tight">
                      Alex Morgan
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Admin
                    </p>
                  </div>
                  <ChevronDown
                    size={16}
                    className="hidden sm:block text-slate-400"
                  />
                </motion.button>
              }
              items={[
                {
                  label: "Profile",
                  icon: User,
                  onClick: () => navigate("/profile"),
                },
                {
                  label: "Settings",
                  icon: Settings,
                  onClick: () => navigate("/settings"),
                },
                { divider: true },
                {
                  label: "Logout",
                  icon: LogOut,
                  onClick: () => console.log("Logout"),
                },
              ]}
            />
          </div>
        </div>
      </div>
    </motion.header>
  );
}
