import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = "http://localhost:5000";

const Spinner = () => (
  <svg
    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    />
  </svg>
);

const SignIn: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // if already logged in → go to dashboard
  useEffect(() => {
    const t = localStorage.getItem("token");
    if (t) navigate("/", { replace: true });
  }, [navigate]);

  const persistAndGo = (token: string, extra?: any) => {
    localStorage.setItem("token", token);
    if (extra?.user) {
      localStorage.setItem("user", JSON.stringify(extra.user));
    }
    navigate("/", { replace: true });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data?.message || "Login failed");

      const token =
        data?.token ??
        data?.accessToken ??
        data?.jwt ??
        data?.user?.token ??
        null;

      if (!token) throw new Error("No token returned");

      persistAndGo(token, data);
    } catch (err: any) {
      // In a real app, this would be a toast notification
      console.error(err.message || "Login error"); 
    } finally {
      setLoading(false);
    }
  };

  const continueWithoutBackend = () => {
    localStorage.setItem("token", `dev-${Date.now()}`);
    navigate("/", { replace: true });
  };

  return (
    <div
      className="min-h-screen bg-black text-white font-sans bg-cover bg-center relative flex items-center justify-center p-6"
      style={{
        backgroundImage:
          'url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto-format&fit-crop")',
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>

      <main className="relative z-10 w-full max-w-md">
        <div className="w-full bg-black bg-opacity-40 backdrop-blur-lg p-8 rounded-2xl border border-gray-700 shadow-2xl">
          <div className="text-center mb-10">
            <img src="/logo.png" alt="IISO Logo" className="w-40 mx-auto mb-4 drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]" />
            <p className="text-sm text-gray-300 mt-1">
              Indian Intelligence in Space Organisation
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <Input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e: any) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e: any) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
            <Button type="submit" disabled={loading}>
              {loading && <Spinner />}
              {loading ? "Signing In..." : "Sign In"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={continueWithoutBackend}
              className="w-full text-center text-xs text-gray-400 hover:text-white transition-colors duration-300"
            >
              Continue without backend (dev)
            </button>
          </div>
          <div className="mt-8 pt-6 border-t border-gray-700">
            <p className="text-xs text-gray-400 text-center">
              Authorised personnel only. Access to this system is restricted and monitored for security purposes.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

// Simple standalone Input + Button
const Input = ({ ...props }) => (
  <input
    className="w-full px-4 py-3 bg-gray-900 bg-opacity-60 border border-blue-400 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all duration-300"
    {...props}
  />
);

const Button = ({ children, ...props }) => (
  <button
    className="w-full flex justify-center items-center px-4 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-bold tracking-wide focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
    {...props}
  >
    {children}
  </button>
);

export default SignIn;

