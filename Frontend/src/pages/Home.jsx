import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center px-4">
      <div className="max-w-4xl w-full glass-card p-10 md:p-14 text-center space-y-8">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
          Modern Task Management
        </p>
        <h1 className="text-3xl md:text-5xl font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Organize your day with TaskFlow Manager
        </h1>
        <p className="text-slate-300 max-w-2xl mx-auto">
          A sleek, responsive dashboard to create, track, and complete your tasks.
          Designed with glassmorphism, smooth animations, and a premium UX.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/dashboard" className="btn-primary">
            Go to Dashboard
          </Link>
          <Link
            to="/login"
            className="px-4 py-2 rounded-xl border border-slate-600 text-slate-200 hover:bg-slate-800/70 transition"
          >
            Login / Register
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;