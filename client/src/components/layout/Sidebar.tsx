import { Link, useLocation, useNavigate } from "react-router-dom";
import * as Icons from "lucide-react";
import { navLinks } from "../../config/navLinks";
import { useAuth } from "../../context/AuthContext";
import { useUI } from "../../context/UIContext";
import { Settings, LogOut, ChevronFirst, ChevronLast, X, Circle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type SidebarProps = {
  role?: 'admin' | 'teacher' | 'student' | 'parent';
  isCollapsed: boolean;
  setIsCollapsed: (value: boolean) => void;
};

type LucideIcon = React.ComponentType<{ className?: string }>;

export default function Sidebar({ role, isCollapsed, setIsCollapsed }: SidebarProps) {
  const { user, logout } = useAuth();
  const { mobileSidebarOpen, closeSidebar } = useUI();
  const location = useLocation();
  const navigate = useNavigate();

  if (!user) return null;

  const sidebarRole = role ?? user.role;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navItemClass = (active: boolean) =>
    `flex items-center gap-4 py-3 px-6 rounded-lg transition-all duration-200 ${
      active
        ? "bg-indigo-600 text-white shadow-md font-semibold"
        : "text-gray-300 hover:bg-gray-700 hover:text-white"
    }`;

  const iconClass = "h-5 w-5";

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`
          bg-gray-800 text-gray-200
          fixed top-0 left-0 h-full pt-16
          transition-all duration-300
          shadow-xl z-40 hidden md:flex flex-col
          ${isCollapsed ? "w-20" : "w-64"}
        `}
      >
        {/* Collapse button at the top */}
        <div className="flex justify-end p-2 border-b border-gray-700 sticky top-0 bg-gray-800 z-10">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded-full hover:bg-gray-700 text-gray-400"
            aria-label="Toggle sidebar"
          >
            {isCollapsed ? (
              <ChevronFirst className="h-5 w-5" />
            ) : (
              <ChevronLast className="h-5 w-5" />
            )}
          </button>
        </div>
        {/* Make all sidebar content scrollable, including settings/logout */}
        <div className="flex flex-col h-[calc(100vh-4rem)] overflow-y-auto">
          {/* Navigation links */}
          <div className="px-2 pt-4 space-y-2">
            {navLinks[sidebarRole]?.map((link, idx) => {
              const Icon = (Icons[link.icon as keyof typeof Icons] as LucideIcon) || Circle;
              const active = location.pathname === link.path;
              return (
                <Link key={idx} to={link.path} className={navItemClass(active)}>
                  <Icon className={iconClass} />
                  {!isCollapsed && (
                    <span className="text-sm font-medium whitespace-nowrap overflow-hidden">
                      {link.name}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
          {/* Settings and Logout directly below nav links */}
          <div className="mt-4 border-t border-gray-700 p-4">
            <Link
              to="/settings"
              className={navItemClass(location.pathname === "/settings")}
            >
              <Settings className={iconClass} />
              {!isCollapsed && (
                <span className="text-sm font-medium whitespace-nowrap overflow-hidden">
                  Settings
                </span>
              )}
            </Link>
            <button
              onClick={handleLogout}
              className={`
                flex items-center gap-4 py-3 px-6 rounded-lg w-full mt-2
                text-red-400 hover:bg-red-800 hover:text-white transition-all duration-200
              `}
            >
              <LogOut className={iconClass} />
              {!isCollapsed && (
                <span className="text-sm font-medium whitespace-nowrap overflow-hidden">
                  Logout
                </span>
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer Sidebar */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm"
              onClick={closeSidebar}
            ></div>
            <motion.div
              className="relative bg-gray-800 text-gray-200 w-64 h-full shadow-lg flex flex-col pt-4"
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <button
                onClick={closeSidebar}
                className="absolute top-4 right-4 p-2 rounded-md text-gray-400 hover:bg-gray-700"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="flex-grow overflow-y-auto mt-12 px-4 space-y-2">
                {navLinks[sidebarRole]?.map((link, idx) => {
                  const Icon = (Icons[link.icon as keyof typeof Icons] as LucideIcon) || Circle;
                  const active = location.pathname === link.path;
                  return (
                    <Link
                      key={idx}
                      to={link.path}
                      onClick={closeSidebar}
                      className={navItemClass(active)}
                    >
                      <Icon className={iconClass} />
                      <span className="text-sm font-medium">{link.name}</span>
                    </Link>
                  );
                })}
              </div>
              <div className="border-t border-gray-700 p-4 mt-auto">
                <Link
                  to="/settings"
                  onClick={closeSidebar}
                  className={navItemClass(location.pathname === "/settings")}
                >
                  <Settings className={iconClass} />
                  <span className="text-sm font-medium">Settings</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className={`
                    flex items-center gap-4 py-3 px-6 rounded-lg w-full mt-2
                    text-red-400 hover:bg-red-800 hover:text-white transition-all duration-200
                  `}
                >
                  <LogOut className={iconClass} />
                  <span className="text-sm font-medium">Logout</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}