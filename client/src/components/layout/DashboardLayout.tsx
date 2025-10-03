import { ReactNode, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import { cn } from "../../lib/helpers";

type DashboardLayoutProps = {
  children: ReactNode;
  role?: 'admin' | 'teacher' | 'student' | 'parent';
};

export default function DashboardLayout({ children, role }: DashboardLayoutProps) {
  const { user } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);

  // If no user is logged in → redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar />

      <div className="flex flex-1 pt-16">
        {/* Sidebar */}
        <Sidebar role={role ?? user.role} isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

        {/* Main Content Area */}
        <main
          className={cn(
            "flex-1 p-4 md:p-8 transition-all duration-300 flex flex-col w-full max-w-full overflow-x-hidden",
            isCollapsed ? "md:ml-20" : "md:ml-64"
          )}
        >
          <div className="bg-white shadow-lg rounded-xl p-6 md:p-8 flex-1 flex flex-col w-full max-w-full overflow-x-hidden">
            {children}
          </div>
        </main>
      </div>

      {/* Footer fixed at bottom, above sidebar */}
      <Footer />
    </div>
  );
}