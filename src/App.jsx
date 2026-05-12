import { useState } from "react";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { DataProvider } from "./store/DataContext";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import CustomersPage from "./pages/Customers";
import PoliciesPage from "./pages/Policies";
import FollowUpsPage from "./pages/FollowUps";
import LeadsPage from "./pages/Leads";
import RenewalsPage from "./pages/Renewals";
import ReportsPage from "./pages/Reports";
import { Menu } from "lucide-react";

const pages = {
  dashboard: Dashboard,
  customers: CustomersPage,
  policies: PoliciesPage,
  followups: FollowUpsPage,
  leads: LeadsPage,
  renewals: RenewalsPage,
  reports: ReportsPage,
};
const pageTitles = {
  dashboard: "Dashboard",
  customers: "Customers",
  policies: "Policies",
  followups: "Follow Ups",
  leads: "Leads",
  renewals: "Renewals",
  reports: "Reports",
};

function AppShell() {
  const [activePage, setActivePage] = useState("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { theme } = useTheme();
  const PageComponent = pages[activePage] || Dashboard;
  const navigate = (page) => {
    setActivePage(page);
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen" style={{ background: theme.bg }}>
      <div className="hidden lg:block">
        <Sidebar
          active={activePage}
          onNavigate={navigate}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed((v) => !v)}
        />
      </div>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black opacity-50"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full">
            <Sidebar
              active={activePage}
              onNavigate={navigate}
              collapsed={false}
              onToggle={() => setMobileOpen(false)}
            />
          </div>
        </div>
      )}
      <div
        className={`transition-all duration-300 ${
          sidebarCollapsed ? "lg:ml-[72px]" : "lg:ml-[240px]"
        }`}
      >
        <div
          className="sticky top-0 z-30 shadow-sm px-6 py-4 flex items-center justify-between"
          style={{
            background: theme.cardBg,
            borderBottom: `1px solid ${theme.border}`,
          }}
        >
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2 rounded-lg hover:opacity-70"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={20} style={{ color: theme.text }} />
            </button>
            <h2
              className="font-bold text-lg"
              style={{
                fontFamily: "DM Serif Display, serif",
                color: theme.text,
              }}
            >
              {pageTitles[activePage]}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium"
              style={{ background: theme.accent + "22", color: theme.accent }}
            >
              🕐{" "}
              {new Date().toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </div>
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
              style={{ background: theme.accent }}
            >
              LA
            </div>
          </div>
        </div>
        <div className="p-6 max-w-6xl">
          <PageComponent onNavigate={navigate} />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <DataProvider>
        <AppShell />
      </DataProvider>
    </ThemeProvider>
  );
}
