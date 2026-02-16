import { NavLink, useNavigate } from "react-router-dom";
import useTheme from "../../hooks/useTheme";
import { cn } from "../../utils/helper";
import { clearAuth, getAuth } from "../../utils/auth";
import Button from "../ui/Button";

const links = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Users", href: "/users" },
  { label: "Settings", href: "/settings" },
];

export default function DashboardLayout({ title = "Dashboard", children }) {
  const navigate = useNavigate();
  const { isDark } = useTheme("dark");
  const auth = getAuth();
  const themeTokenClass = isDark
    ? "dashboard-theme-dark"
    : "dashboard-theme-light";

  const shellClass = isDark
    ? "bg-[#000000] text-[#FFFFFF]"
    : "bg-[#F8F8FA] text-[#111113]";
  const sidebarClass = isDark
    ? "border-[#222228] bg-[#111114]/90"
    : "border-[#D7D7DC] bg-[#FFFFFF]";
  const headerClass = isDark
    ? "border-[#222228] bg-[#111114]/70"
    : "border-[#D7D7DC] bg-[#FFFFFF]/80";

  const handleLogout = () => {
    clearAuth();
    navigate("/login", { replace: true });
  };

  return (
    <div className={cn("min-h-screen", shellClass, themeTokenClass)}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 px-6 md:grid-cols-[16rem_minmax(0,1fr)]">
        <aside
          className={cn(
            "border-b md:min-h-screen md:border-b-0 md:border-r",
            sidebarClass,
          )}
          aria-label="Sidebar navigation"
        >
          <div className="px-6 py-5">
            <NavLink
              to="/dashboard"
              className={cn(
                "inline-flex items-center rounded-md text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
                isDark
                  ? "text-[#D7AEFB] focus-visible:outline-white"
                  : "text-[#6D28D9] focus-visible:outline-[#6D28D9]",
              )}
            >
              SaaS Panel
            </NavLink>
          </div>

          <nav className="px-4 pb-6" aria-label="Primary">
            <ul className="grid grid-cols-3 gap-2 md:grid-cols-1">
              {links.map((item) => (
                <li key={item.href}>
                  <NavLink
                    to={item.href}
                    className={({ isActive }) =>
                      cn(
                        "block rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
                        isDark
                          ? "focus-visible:outline-white"
                          : "focus-visible:outline-[#6D28D9]",
                        isDark
                          ? isActive
                            ? "bg-[linear-gradient(132deg,rgba(255,152,152,0.2)_0%,rgba(128,84,255,0.3)_100%)] text-[#FFFFFF]"
                            : "text-[#C6C6CB] hover:bg-[#18181C] hover:text-[#FFFFFF]"
                          : isActive
                            ? "bg-[#EEE7FF] text-[#6D28D9]"
                            : "text-[#51515A] hover:bg-[#F2F2F6] hover:text-[#111113]",
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="min-w-0">
          <header className={cn("border-b", headerClass)}>
            <div className="max-w-7xl mx-auto flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <h1 className="text-lg font-semibold tracking-tight text-[var(--text-primary,#FFFFFF)]">
                {title}
              </h1>
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-sm text-[var(--text-muted,#9E9E9E)] break-all">
                  {auth?.email || "Signed in"}
                </p>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={handleLogout}
                >
                  Log out
                </Button>
              </div>
            </div>
          </header>

          <main
            id="main-content"
            className="max-w-7xl mx-auto min-w-0 px-6 py-6"
          >
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
