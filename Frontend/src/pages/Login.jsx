// src/pages/Login.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Toast from "../components/ui/Toast";

const Login = () => {
  const navigate = useNavigate();
  const { login, register, loading } = useAuth();

  const [isRegister, setIsRegister] = useState(false);
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);

  const handleChange = (e) => {
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    const newErrors = {};
    if (isRegister && !values.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!values.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
      newErrors.email = "Email is not valid";
    }
    if (!values.password.trim()) {
      newErrors.password = "Password is required";
    } else if (values.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      if (isRegister) {
        await register(values.name, values.email, values.password);
        setToast({ type: "success", message: "Account created. Logged in!" });
      } else {
        await login(values.email, values.password);
        setToast({ type: "success", message: "Welcome back!" });
      }
      setTimeout(() => navigate("/dashboard"), 600);
    } catch (error) {
      const msg =
        error?.response?.data?.message || "Authentication failed. Try again.";
      setToast({ type: "error", message: msg });
    }
  };

  const toggleMode = () => {
    setIsRegister((prev) => !prev);
    setErrors({});
    setToast(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center px-4">
      <Toast message={toast?.message} type={toast?.type} />

      <div className="max-w-md w-full glass-card px-8 py-10 md:px-10 md:py-12 text-slate-100 relative overflow-hidden">
        {/* Glow background */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-primary/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-pink-500/20 blur-3xl" />
        </div>

        <div className="mb-6 text-center space-y-2">
          <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400">
            TaskFlow Manager
          </p>
          <h1 className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-primary to-pink-500 bg-clip-text text-transparent">
            {isRegister ? "Create your account" : "Welcome back"}
          </h1>
          <p className="text-xs text-slate-400">
            {isRegister
              ? "Sign up to start organizing your tasks in a modern dashboard."
              : "Log in to access your personalized task workspace."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="block text-sm mb-1">
                Name <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={values.name}
                onChange={handleChange}
                className={`neu-input w-full ${
                  errors.name ? "border-rose-500" : ""
                }`}
                placeholder="John Doe"
              />
              {errors.name && (
                <p className="text-xs text-rose-400 mt-1">{errors.name}</p>
              )}
            </div>
          )}

          <div>
            <label className="block text-sm mb-1">
              Email <span className="text-rose-400">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              className={`neu-input w-full ${
                errors.email ? "border-rose-500" : ""
              }`}
              placeholder="you@example.com"
            />
            {errors.email && (
              <p className="text-xs text-rose-400 mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm mb-1">
              Password <span className="text-rose-400">*</span>
            </label>
            <input
              type="password"
              name="password"
              value={values.password}
              onChange={handleChange}
              className={`neu-input w-full ${
                errors.password ? "border-rose-500" : ""
              }`}
              placeholder="••••••••"
            />
            {errors.password && (
              <p className="text-xs text-rose-400 mt-1">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full mt-2 flex items-center justify-center gap-2"
          >
            {loading && (
              <span className="h-4 w-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            )}
            <span>{isRegister ? "Create account" : "Log in"}</span>
          </button>
        </form>

        <div className="mt-5 text-xs text-center text-slate-400">
          {isRegister ? (
            <>
              Already have an account?{" "}
              <button
                type="button"
                onClick={toggleMode}
                className="text-primary hover:text-primaryDark underline underline-offset-4"
              >
                Sign in
              </button>
            </>
          ) : (
            <>
              New here?{" "}
              <button
                type="button"
                onClick={toggleMode}
                className="text-primary hover:text-primaryDark underline underline-offset-4"
              >
                Create an account
              </button>
            </>
          )}
        </div>

        <div className="mt-3 text-[10px] text-center text-slate-500">
          <Link
            to="/"
            className="hover:text-slate-300 underline underline-offset-4"
          >
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
