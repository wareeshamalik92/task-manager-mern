import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { useState } from "react";

const Layout = ({ children }) => {
  const [dark, setDark] = useState(true);

  const handleToggleTheme = () => setDark((prev) => !prev);

  return (
    <div
      className={
        dark ? "bg-slate-950 text-slate-100" : "bg-slate-100 text-slate-900"
      }
    >
      <div className="min-h-screen flex flex-col">
        <Navbar onToggleTheme={handleToggleTheme} />
        <div className="flex flex-1">
          <Sidebar />
          <main className="flex-1 p-4 md:p-8 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Layout;
