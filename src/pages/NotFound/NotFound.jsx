import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    FaHome,
    FaArrowLeft,
    FaBookOpen,
    FaCompass,
    FaHeadset,
} from "react-icons/fa";

export default function NotFound() {
    const navigate = useNavigate();

    return (
        <main className="min-h-[75vh] flex items-center justify-center px-4 py-12">
            <div className="relative w-full max-w-3xl overflow-hidden rounded-xl border border-base-300/80 bg-base-100 p-7 sm:p-12 text-center shadow-2xl">
                {/* Decorative glowing orbs */}
                <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary/15 blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-accent/15 blur-3xl pointer-events-none" />

                <div className="relative z-10 space-y-6">
                    {/* Top badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-base-200/80 border border-primary/25 text-primary text-xs sm:text-sm font-bold">
                        <FaCompass className="text-secondary" />
                        <span>Course MasterBD • Page Not Found</span>
                    </div>

                    {/* Giant 404 */}
                    <div className="relative select-none">
                        <h1 className="text-7xl sm:text-9xl font-black tracking-tighter bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                            404
                        </h1>
                        <div className="h-[3px] w-24 mx-auto mt-2 rounded-xl bg-gradient-to-r from-primary via-secondary to-accent" />
                    </div>

                    {/* Message */}
                    <div className="max-w-xl mx-auto space-y-2">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-base-content">
                            Looks like this lesson took a wrong turn
                        </h2>
                        <p className="text-sm sm:text-base text-base-content/75 leading-relaxed">
                            The page you are looking for might have been moved, expired, or never existed. Head back to your dashboard or explore our active cohorts.
                        </p>
                    </div>

                    {/* Action buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                        <Link
                            to="/"
                            className="btn w-full sm:w-auto rounded-xl border-0 text-white bg-gradient-to-r from-primary via-secondary to-accent hover:opacity-95 shadow-lg shadow-primary/20 font-bold gap-2 px-6"
                        >
                            <FaHome />
                            <span>Back to Home</span>
                        </Link>

                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            className="btn w-full sm:w-auto rounded-xl btn-outline border-base-300 hover:border-primary font-bold gap-2 px-6"
                        >
                            <FaArrowLeft />
                            <span>Go Back</span>
                        </button>
                    </div>

                    {/* Helpful quick links */}
                    <div className="pt-6 border-t border-base-300/70 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-semibold">
                        <Link
                            to="/courses"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-base-200/70 hover:bg-primary/15 hover:text-primary transition-colors"
                        >
                            <FaBookOpen />
                            <span>Browse Courses</span>
                        </Link>
                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-base-200/70 hover:bg-secondary/15 hover:text-secondary transition-colors"
                        >
                            <FaHeadset />
                            <span>Contact Support</span>
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}