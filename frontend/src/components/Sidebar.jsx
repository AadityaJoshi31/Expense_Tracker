import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Logo from "./Logo";
import { ExpensesIcon, CategoriesIcon, ProfileIcon, LogoutIcon } from "./Icons";

const links = [
  { to: "/expenses", label: "Expenses", Icon: ExpensesIcon },
  { to: "/categories", label: "Categories", Icon: CategoriesIcon },
  { to: "/profile", label: "Profile", Icon: ProfileIcon },
];

export default function Sidebar() {
  const { logout } = useAuth();

  return (
    <aside className="sticky top-0 flex h-screen w-60 shrink-0 flex-col border-r border-gray-200 bg-white">
      <div className="flex items-center gap-3 px-6 py-6">
        <Logo className="h-10 w-10" />
        <span className="text-[15px] font-semibold">Expense Tracker</span>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {links.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? "bg-primary-soft text-primary"
                  : "text-muted hover:bg-gray-100 hover:text-ink"
              }`
            }
          >
            <Icon />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-gray-200 p-3">
        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-muted transition hover:bg-gray-100 hover:text-ink"
        >
          <LogoutIcon />
          Logout
        </button>
      </div>
    </aside>
  );
}