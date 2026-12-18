import { useState } from "react";
import { registerUser } from "../../services/auth.api";
import { Link, useNavigate } from "react-router-dom";
import {
    FaUser,
    FaEnvelope,
    FaLock,
    FaEye,
    FaEyeSlash,
    FaKey,
    FaUserPlus,
    FaExclamationCircle,
} from "react-icons/fa";

export default function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({ name: "", email: "", password: "", adminKey: "" });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [showPassword, setShowPassword] = useState(false);
    const [showAdminKey, setShowAdminKey] = useState(false);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            setError(null);

            const payload = {
                name: form.name.trim(),
                email: form.email.trim(),
                password: form.password,
            };
            if (form.adminKey.trim()) {
                payload.adminKey = form.adminKey.trim();
            }

            await registerUser(payload);
            navigate("/login");
        } catch (err) {
            setError(err.response?.data?.message || "Register failed");
        } finally {
            setLoading(false);
        }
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
                            <FaUserPlus className="text-xl" />
                        </div>
                        <h1 className="text-3xl font-black tracking-tight">
                            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                                Create Account
                            </span>
                        </h1>
                        <p className="text-sm text-base-content/70">
                            Start your learning journey with Course MasterBD
                        </p>
                    </div>

                    {/* Error Alert */}
                    {error && (
                        <div className="alert alert-error rounded-xl py-3 text-sm shadow-md mb-4 flex items-center gap-2">
                            <FaExclamationCircle className="shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Full Name */}
                        <div className="form-control">
                            <label className="label pb-1.5">
                                <span className="label-text font-semibold text-sm">Full Name</span>
                            </label>
                            <div className="relative">
                                <FaUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/45 text-sm pointer-events-none" />
                                <input
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    className="input input-bordered w-full pl-10 rounded-xl bg-base-200/40 focus:bg-base-100 focus:input-primary transition-colors"
                                    required
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div className="form-control">
                            <label className="label pb-1.5">
                                <span className="label-text font-semibold text-sm">Email Address</span>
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

                        {/* Password with show/hide toggle */}
                        <div className="form-control">
                            <label className="label pb-1.5">
                                <span className="label-text font-semibold text-sm">Password</span>
                            </label>
                            <div className="relative">
                                <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/45 text-sm pointer-events-none" />
                                <input
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    value={form.password}
                                    onChange={handleChange}
                                    placeholder="Create a strong password"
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

                        {/* Optional Admin Registration Key */}
                        <div className="rounded-xl border border-base-300/70 bg-base-200/35 p-3">
                            <div className="flex items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-base-content/80">
                                    <FaKey className="text-secondary text-xs" />
                                    Admin Registration (Optional)
                                </span>
                                <button
                                    type="button"
                                    onClick={() => setShowAdminKey(!showAdminKey)}
                                    className="btn btn-xs rounded-xl btn-ghost text-primary font-semibold"
                                >
                                    {showAdminKey ? "Hide" : "Show"}
                                </button>
                            </div>

                            {showAdminKey && (
                                <div className="mt-2.5 space-y-1">
                                    <input
                                        name="adminKey"
                                        type="password"
                                        value={form.adminKey}
                                        onChange={handleChange}
                                        placeholder="Enter admin registration key"
                                        className="input input-bordered input-sm w-full rounded-xl bg-base-100 focus:input-secondary"
                                    />
                                    <p className="text-[11px] text-base-content/60 px-1">
                                        Only required for admin account creation
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="btn w-full rounded-xl border-0 text-white bg-gradient-to-r from-primary via-secondary to-accent hover:opacity-95 shadow-lg shadow-primary/25 font-bold gap-2 mt-2"
                        >
                            {loading ? (
                                <>
                                    <span className="loading loading-spinner loading-sm"></span>
                                    Creating Account...
                                </>
                            ) : (
                                <>
                                    <FaUserPlus />
                                    Create Account
                                </>
                            )}
                        </button>
                    </form>

                    {/* Footer Link */}
                    <p className="text-sm mt-6 text-center text-base-content/70">
                        Already have an account?{" "}
                        <Link className="text-primary hover:underline font-bold" to="/login">
                            Login
                        </Link>
                    </p>
                </div>
            </div>
        </main>
    );
}