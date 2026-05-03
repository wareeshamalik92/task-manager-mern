import { useAuth } from "../../context/AuthContext";

const Navbar = ({ onToggleTheme }) => {
  const { user, logout } = useAuth();

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/70 backdrop-blur">
      <div className="flex items-center gap-2">
        <div className="h-9 w-9 rounded-2xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center shadow-lg">
          <span className="text-xs font-bold">TM</span>
        </div>
        <span className="font-semibold text-slate-100">TaskFlow Manager</span>
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleTheme}
          className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 transition-colors"
        >
          🌓
        </button>
        {user && (
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-300">{user.name}</span>
            <button onClick={logout} className="btn-primary text-sm px-3 py-1">
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
