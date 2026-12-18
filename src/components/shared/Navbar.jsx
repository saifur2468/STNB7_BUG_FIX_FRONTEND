import { Link, NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { getToken, clearToken } from "../../utils/auth";
import { getMe } from "../../services/auth.api";

export default function Navbar() {
    const navigate = useNavigate();
    const [token, setToken] = useState(() => getToken());
    const [devBypass, setDevBypass] = useState(() => localStorage.getItem("dev_bypass") === "true");
    const [me, setMe] = useState(null);

    // ✅ Active pill + subtle gradient glow
    const navLinkClass = ({ isActive }) =>
        isActive
            ? "px-3.5 py-1.5 rounded-full bg-gradient-to-r from-primary/15 via-secondary/15 to-accent/15 text-primary font-semibold ring-1 ring-primary/30 shadow-xs transition-all"
            : "px-3.5 py-1.5 rounded-full text-base-content/75 hover:text-primary hover:bg-base-200/70 font-medium transition-all";

    const handleLogout = () => {
        clearToken();
        localStorage.removeItem("dev_bypass");
        setToken(null);
        setDevBypass(false);
        setMe(null);
        navigate("/", { replace: true });
    };

    useEffect(() => {
        let active = true;
        const loadMe = async () => {
            if (!token) {
                if (active) setMe(null);
                return;
            }
            try {
                const res = await getMe();
                if (active) setMe(res.data);
            } catch {
                clearToken();
                if (active) {
                    setToken(null);
                    setMe(null);
                }
            }
        };
        loadMe();
        return () => {
            active = false;
        };
    }, [token]);

    const initials = me?.name
        ? me.name
              .split(" ")
              .filter(Boolean)
              .map((w) => w[0])
              .slice(0, 2)
              .join("")
              .toUpperCase()
        : "U";

    const dashboardPath = me?.role === "admin" ? "/admin" : "/student";

    return (
        <header className="sticky top-0 z-50 bg-base-100/85 backdrop-blur-xl border-b border-base-300/70 shadow-sm">
            {/* Colorful top accent bar */}
            <div className="h-[3px] w-full bg-gradient-to-r from-primary via-secondary to-accent" />

            <div className="navbar max-w-6xl mx-auto px-3 sm:px-5 py-2">
                {/* LEFT: Logo */}
                <div className="navbar-start">
                    <div className="flex items-center gap-2">
                        <Logo />
                        {devBypass && !token && (
                            <span className="hidden sm:inline-flex badge badge-sm bg-amber-500/15 text-amber-600 border-amber-500/30 font-medium">
                                DEV
                            </span>
                        )}
                    </div>
                </div>

                {/* CENTER: Desktop menu */}
                <div className="navbar-center hidden md:flex">
                    <nav aria-label="Primary Navigation">
                        <ul className="flex items-center gap-1.5 bg-base-200/50 p-1 rounded-full border border-base-300/60">
                            <li>
                                <NavLink className={navLinkClass} to="/" end>
                                    Home
                                </NavLink>
                            </li>
                            <li>
                                <NavLink className={navLinkClass} to="/courses">
                                    Courses
                                </NavLink>
                            </li>

                            {token && me ? (
                                <li>
                                    <NavLink className={navLinkClass} to={dashboardPath}>
                                        Dashboard
                                    </NavLink>
                                </li>
                            ) : devBypass ? (
                                <>
                                    <li>
                                        <NavLink className={navLinkClass} to="/student">
                                            Student Portal
                                        </NavLink>
                                    </li>
                                    <li>
                                        <NavLink className={navLinkClass} to="/admin">
                                            Admin Portal
                                        </NavLink>
                                    </li>
                                </>
                            ) : null}
                        </ul>
                    </nav>
                </div>

                {/* RIGHT: User Profile & Mobile Menu */}
                <div className="navbar-end gap-2">
                    <div className="rounded-full p-0.5 bg-gradient-to-tr from-primary/20 via-secondary/20 to-accent/20">
                        <ThemeToggle />
                    </div>

                    {/* Desktop buttons if NOT logged in */}
                    {!token && (
                        <div className="hidden md:flex items-center gap-2">
                            <Link
                                to="/login"
                                className="btn btn-sm rounded-full btn-ghost border border-base-300/80 hover:border-primary/50 hover:text-primary"
                            >
                                Login
                            </Link>
                            <Link
                                to="/register"
                                className="btn btn-sm rounded-full border-0 text-white bg-gradient-to-r from-primary via-secondary to-accent hover:opacity-95 shadow-md shadow-primary/25"
                            >
                                Enroll Now
                            </Link>
                        </div>
                    )}

                    {/* Desktop avatar if logged in */}
                    {token && me && (
                        <div className="hidden md:block dropdown dropdown-end">
                            <button
                                type="button"
                                tabIndex={0}
                                className="btn btn-ghost btn-circle avatar p-0.5 bg-gradient-to-tr from-primary via-secondary to-accent hover:scale-105 transition-transform"
                            >
                                <div className="w-9 h-9 rounded-full bg-base-100 p-[2px]">
                                    <div className="w-full h-full rounded-full bg-gradient-to-br from-primary to-secondary text-primary-content flex items-center justify-center font-bold text-xs">
                                        {initials}
                                    </div>
                                </div>
                            </button>

                            <ul
                                tabIndex={0}
                                className="dropdown-content menu mt-3 p-3 shadow-2xl bg-base-100/95 backdrop-blur-xl rounded-2xl w-64 border border-base-300/80 z-50"
                            >
                                <li className="pointer-events-none mb-1">
                                    <div className="flex flex-col items-start gap-0.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border border-primary/15">
                                        <p className="font-bold text-sm text-base-content">{me.name}</p>
                                        <p className="text-xs text-base-content/70 truncate w-full">{me.email}</p>
                                        <span className="mt-1.5 badge badge-sm border-0 bg-gradient-to-r from-primary to-secondary text-white capitalize">
                                            {me.role}
                                        </span>
                                    </div>
                                </li>

                                <li>
                                    <Link to={dashboardPath} className="rounded-xl hover:bg-primary/10 hover:text-primary font-medium">
                                        Dashboard
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/profile" className="rounded-xl hover:bg-secondary/10 hover:text-secondary font-medium">
                                        Profile
                                    </Link>
                                </li>
                                <div className="my-1.5 border-t border-base-300/70" />
                                <li>
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="rounded-xl text-error hover:bg-error/15 font-semibold"
                                    >
                                        Logout
                                    </button>
                                </li>
                            </ul>
                        </div>
                    )}

                    {/* 📱 Mobile Hamburger Menu */}
                    <div className="dropdown dropdown-end md:hidden">
                        <button
                            type="button"
                            tabIndex={0}
                            aria-label="Open Menu"
                            className="btn btn-ghost btn-circle bg-base-200/70 hover:bg-primary/15 hover:text-primary"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            </svg>
                        </button>

                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content mt-3 p-4 shadow-2xl bg-base-100/95 backdrop-blur-xl rounded-2xl w-72 border border-base-300/80 z-50 max-h-[85vh] overflow-y-auto space-y-1"
                        >
                            {token && me && (
                                <div className="flex flex-col items-center gap-1 p-3 mb-2 rounded-2xl bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border border-primary/15">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary text-primary-content flex items-center justify-center font-bold text-sm shadow-md">
                                        {initials}
                                    </div>
                                    <p className="font-bold text-sm mt-1">{me?.name}</p>
                                    <p className="text-xs text-base-content/70 truncate max-w-[210px]">{me?.email}</p>
                                    <span className="badge badge-xs border-0 bg-gradient-to-r from-primary to-secondary text-white capitalize mt-0.5">
                                        {me?.role}
                                    </span>
                                </div>
                            )}

                            <li>
                                <NavLink className={navLinkClass} to="/" end>
                                    Home
                                </NavLink>
                            </li>
                            <li>
                                <NavLink className={navLinkClass} to="/courses">
                                    Courses
                                </NavLink>
                            </li>

                            {token && me && (
                                <li>
                                    <NavLink className={navLinkClass} to={dashboardPath}>
                                        Dashboard
                                    </NavLink>
                                </li>
                            )}

                            {!token && devBypass && (
                                <>
                                    <li>
                                        <NavLink className={navLinkClass} to="/student">
                                            Student Portal
                                        </NavLink>
                                    </li>
                                    <li>
                                        <NavLink className={navLinkClass} to="/admin">
                                            Admin Portal
                                        </NavLink>
                                    </li>
                                </>
                            )}

                            <div className="my-2 border-t border-base-300/70" />

                            {!token ? (
                                <div className="flex flex-col gap-2 pt-1">
                                    <Link to="/login" className="btn btn-ghost border border-base-300 btn-sm rounded-xl w-full">
                                        Login
                                    </Link>
                                    <Link
                                        to="/register"
                                        className="btn border-0 text-white bg-gradient-to-r from-primary via-secondary to-accent btn-sm rounded-xl w-full shadow-md"
                                    >
                                        Enroll Now
                                    </Link>
                                </div>
                            ) : (
                                <>
                                    <li>
                                        <Link to="/profile" className="rounded-xl font-medium">
                                            Profile
                                        </Link>
                                    </li>
                                    <li>
                                        <button
                                            type="button"
                                            onClick={handleLogout}
                                            className="btn btn-error btn-outline btn-sm rounded-xl w-full mt-2"
                                        >
                                            Logout
                                        </button>
                                    </li>
                                </>
                            )}
                        </ul>
                    </div>
                </div>
            </div>
        </header>
    );
}