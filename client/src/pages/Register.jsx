import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Stethoscope, Mail, Lock, User, Loader2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const { register, authError, authLoading, clearError } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullname: "",
    email: "",
    password: "",
    confirmpassword: "",
  });
  const [localError, setLocalError] = useState("");

  const handleChange = (e) => {
    clearError();
    setLocalError("");
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.fullname.trim().length < 3) {
      setLocalError("Full name must be at least 3 characters.");
      return;
    }
    if (form.password.length < 7) {
      setLocalError("Password must be at least 7 characters.");
      return;
    }
    if (form.password !== form.confirmpassword) {
      setLocalError("Passwords do not match.");
      return;
    }

    const ok = await register(form);
    if (ok) navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-sand-50 px-4 py-10">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-espresso-900 flex items-center justify-center mb-4 shadow-sm">
            <Stethoscope className="w-7 h-7 text-sand-400" />
          </div>
          <h1 className="font-serif text-2xl text-espresso-900">AI Medical Chatbot</h1>
          <p className="text-sm text-espresso-900/50 mt-1">Create your account to get started</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-sm border border-sand-200 p-8 space-y-5"
        >
          {(localError || authError) && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
              {localError || authError}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium uppercase tracking-wide text-espresso-900/50 mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-espresso-900/30 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                name="fullname"
                required
                value={form.fullname}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-sand-200 bg-sand-50 text-sm text-espresso-900 placeholder:text-espresso-900/30 focus:outline-none focus:ring-2 focus:ring-sand-400/60 focus:border-sand-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wide text-espresso-900/50 mb-1.5">
              Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-espresso-900/30 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-sand-200 bg-sand-50 text-sm text-espresso-900 placeholder:text-espresso-900/30 focus:outline-none focus:ring-2 focus:ring-sand-400/60 focus:border-sand-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wide text-espresso-900/50 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-espresso-900/30 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                name="password"
                required
                value={form.password}
                onChange={handleChange}
                placeholder="At least 7 characters"
                className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-sand-200 bg-sand-50 text-sm text-espresso-900 placeholder:text-espresso-900/30 focus:outline-none focus:ring-2 focus:ring-sand-400/60 focus:border-sand-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wide text-espresso-900/50 mb-1.5">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-espresso-900/30 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                name="confirmpassword"
                required
                value={form.confirmpassword}
                onChange={handleChange}
                placeholder="Re-enter password"
                className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-sand-200 bg-sand-50 text-sm text-espresso-900 placeholder:text-espresso-900/30 focus:outline-none focus:ring-2 focus:ring-sand-400/60 focus:border-sand-400"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={authLoading}
            className="w-full bg-espresso-900 text-sand-50 rounded-xl py-2.5 text-sm font-medium hover:bg-espresso-950 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {authLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            Create Account
          </button>

          <p className="text-center text-sm text-espresso-900/60">
            Already have an account?{" "}
            <Link to="/login" className="text-espresso-900 font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </form>

        <p className="text-center text-xs text-espresso-900/40 mt-6">
          This chatbot provides general information only. Always consult a licensed physician for medical advice.
        </p>
      </div>
    </div>
  );
};

export default Register;
