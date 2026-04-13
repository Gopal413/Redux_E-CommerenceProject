import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const HandleInput = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const { loginstore } = useSelector((state) => state.products);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!data.email || !data.password) {
      alert("Enter the email and password");
      return;
    }

    if (!loginstore) {
      alert("No account found. Please sign up first.");
      return;
    }

    const emailMatch = data.email === loginstore.email;
    const passMatch = data.password === loginstore.password;

    if (emailMatch && passMatch) {
      navigate("/", { replace: true });
      return;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-[0_18px_40px_rgba(15,23,42,0.9)] space-y-5"
      >
       
        <div className="space-y-1">
          <h1 className="text-xl font-semibold text-slate-50">Login</h1>
          <p className="text-xs text-slate-400">
            Please sign up first, then use your credentials to login.
          </p>
          <p className="text-[11px] text-amber-400">
            Note: You must create an account on the Signup page before you can
            login.
          </p>
        </div>

       
        <div className="space-y-1">
          <label className="text-xs text-slate-300">Email</label>
          <input
            type="email"
            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
            name="email"
            value={data.email}
            onChange={HandleInput}
            placeholder="you@example.com"
          />
        </div>

    
        <div className="space-y-1">
          <label className="text-xs text-slate-300">Password</label>
          <input
            type="password"
            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
            name="password"
            value={data.password}
            onChange={HandleInput}
            placeholder="••••••••"
          />
        </div>

        
        <div className="space-y-3 pt-2">
          <button
            type="submit"
            className="w-full rounded-lg bg-emerald-500 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 active:scale-95 transition"
          >
            Login
          </button>

          <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
            <span className="h-px flex-1 bg-slate-800" />
            <span>New here?</span>
            <span className="h-px flex-1 bg-slate-800" />
          </div>

          <Link
            to="/signup"
            className="block w-full rounded-lg border border-emerald-500/60 bg-transparent py-2 text-center text-xs font-semibold text-emerald-400 hover:bg-emerald-500/10 active:scale-95 transition"
          >
            Go to Signup
          </Link>
        </div>
      </form>
    </div>
  );
}

export default Login;
