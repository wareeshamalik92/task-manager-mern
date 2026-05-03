import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const linkClass =
    "flex items-center gap-2 px-4 py-2 text-sm rounded-xl hover:bg-slate-800/70 transition-colors";
  const activeClass =
    "bg-gradient-to-r from-primary/20 to-accent/10 text-primary";

  return (
    <aside className="hidden md:flex flex-col w-60 border-r border-slate-800 bg-slate-950/80 backdrop-blur-xl">
      <nav className="flex-1 px-3 py-6 space-y-2">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `${linkClass} ${isActive ? activeClass : "text-slate-300"}`
          }
        >
          <span>📊</span> <span>Dashboard</span>
        </NavLink>
        <NavLink
          to="/tasks/new"
          className={({ isActive }) =>
            `${linkClass} ${isActive ? activeClass : "text-slate-300"}`
          }
        >
          <span>➕</span> <span>Add Task</span>
        </NavLink>
      </nav>
      <div className="p-4 text-xs text-slate-500">
        © {new Date().getFullYear()} TaskFlow
      </div>
    </aside>
  );
};

export default Sidebar;
