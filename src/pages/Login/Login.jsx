import { useState } from "react";
import { loginUser } from "../../services/auth.api";
import { saveToken } from "../../utils/auth";
import { Link } from "react-router-dom";
import {
    FaEnvelope,
    FaLock,
    FaEye,
    FaEyeSlash,
    FaSignInAlt,
    FaShieldAlt,
    FaUserGraduate,
    FaExclamationCircle,
    FaBolt,
} from "react-icons/fa";

const DEMO_USERS = {
    admin: { email: "admin@coursemaster.com", password: "admin123" },
    student: { email: "student@coursemaster.com", password: "student123" },
};

// Token ta shob jaygay ekbhabe save kore (form login, quick login, shob ekoi)
const persistSession = (token) => {
    saveToken(token);
    localStorage.setItem("token", token);
    localStorage.setItem("user_token", token);
};

// Role onujayi redirect
const goByRole = (role) => {
    window.location.href = role === "admin" ? "/admin" : "/student";
};

export default function Login() {
    const [form, setForm] = useState({ email: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    // Shob login ei ekta function diye hoy
    const doLogin = async (credentials) => {
        try {
            setLoading(true);
            setError(null);

            const res = await loginUser(credentials);
            persistSession(res.data.token);
            goByRole(res.data.user?.role);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                    "Login failed. Please check your credentials."
            );
            setLoading(false);
        }
    };

    const handleQuickLogin = (user) => {
        setForm(user);
        doLogin(user);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        doLogin({
            email: form.email.trim().toLowerCase(),
            password: form.password,
        });
    };

    return (
        <main className="min-h-[80vh] flex items-center justify-center px-3 sm:px-4 py-10">
            <div className="relative w-full max-w-md overflow-hidden rounded-xl bg-base-100 border border-base-300/80 shadow-2xl">
                {/* Colorful top accent bar */}
                <div className="h-[4px] w-full bg-gradient-to-r from-primary via-secondary to-accent" />

                {/* Subtle decorative glow */}
                <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
                <div className="absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-accent/10 blur-3xl pointer-events-none" />

                <div className="relative z-10 p-6 sm:p-8">
                    {/* Header */}
                    <div className="text-center mb-6 space-y-2">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 text-primary border border-primary/25 shadow-sm mb-1">
                            <FaSignInAlt className="text-xl" />
                        </div>
                        <h1 className="text-3xl font-black tracking-tight">
                            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                                Welcome Back
                            </span>
                        </h1>
                        <p className="text-sm text-base-content/70">
                            Sign in to access your Course MasterBD dashboard
                        </p>
                    </div>

                    {/* Error Alert */}
                    {error && (
                        <div className="alert alert-error rounded-xl py-3 text-sm shadow-md mb-4 flex items-center gap-2">
                            <FaExclamationCircle className="shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}

                    {/* Quick Demo Login */}
                    <div className="mb-5 p-3.5 rounded-xl bg-base-200/50 border border-base-300/80 space-y-2.5">
                        <div className="flex items-center justify-between">
                            <p className="text-xs font-bold text-base-content/80 flex items-center gap-1.5">
                                <FaBolt className="text-primary" /> Quick Demo Login
                            </p>
                            <span className="badge badge-xs badge-outline text-[10px]">
                                Testing
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                type="button"
                                disabled={loading}
                                onClick={() => handleQuickLogin(DEMO_USERS.admin)}
                                className="btn btn-sm rounded-xl bg-primary/15 hover:bg-primary text-primary hover:text-white border border-primary/30 gap-1.5 font-semibold"
                            >
                                <FaShieldAlt className="text-xs" /> Admin
                            </button>
                            <button
                                type="button"
                                disabled={loading}
                                onClick={() => handleQuickLogin(DEMO_USERS.student)}
                                className="btn btn-sm rounded-xl bg-secondary/15 hover:bg-secondary text-secondary hover:text-white border border-secondary/30 gap-1.5 font-semibold"
                            >
                                <FaUserGraduate className="text-xs" /> Student
                            </button>
                        </div>
                    </div>

                    {/* Login Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Email */}
                        <div className="form-control">
                            <label className="label pb-1.5">
                                <span className="label-text font-semibold text-sm">
                                    Email Address
                                </span>
                            </label>
                            <div className="relative">
                                <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/45 text-sm pointer-events-none" />
                                <input
                                    name="email"
                                    type="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                    className="input input-bordered w-full pl-10 rounded-xl bg-base-200/40 focus:bg-base-100 focus:input-primary transition-colors"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="form-control">
                            <label className="label pb-1.5">
                                <span className="label-text font-semibold text-sm">
                                    Password
                                </span>
                            </label>
                            <div className="relative">
                                <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/45 text-sm pointer-events-none" />
                                <input
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    value={form.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    className="input input-bordered w-full pl-10 pr-10 rounded-xl bg-base-200/40 focus:bg-base-100 focus:input-primary transition-colors"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-base-content/50 hover:text-primary transition-colors"
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </button>
                            </div>
                        </div>

                        {/* Submit */}
                        <button
                            disabled={loading}
                            type="submit"
                            className="btn w-full rounded-xl border-0 text-white bg-gradient-to-r from-primary via-secondary to-accent hover:opacity-95 shadow-lg shadow-primary/25 font-bold gap-2 mt-2"
                        >
                            {loading ? (
                                <>
                                    <span className="loading loading-spinner loading-sm"></span>
                                    Signing in...
                                </>
                            ) : (
                                <>
                                    <FaSignInAlt /> Sign In
                                </>
                            )}
                        </button>
                    </form>

                    {/* Footer Link */}
                    <p className="text-sm mt-6 text-center text-base-content/70">
                        Don&apos;t have an account?{" "}
                        <Link
                            className="text-primary hover:underline font-bold"
                            to="/register"
                        >
                            Create an account
                        </Link>
                    </p>
                </div>
            </div>
        </main>
    );
}