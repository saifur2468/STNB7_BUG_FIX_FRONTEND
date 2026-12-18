import React from "react";
import { FaGooglePlay, FaWindows } from "react-icons/fa";
import { MdPlayCircleFilled } from "react-icons/md";

export default function DownloadAppSection({
    androidUrl = "#download-android",
    windowsUrl = "#download-windows",
}) {
    return (
        <section className="relative w-full overflow-hidden py-12 sm:py-16 px-4 sm:px-8 my-12 bg-gradient-to-br from-[#063b36] via-[#0c5c52] to-[#0f766e] shadow-2xl">
            {/* Subtle decorative glow */}
            <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-emerald-400/15 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-16 w-80 h-80 rounded-full bg-teal-300/15 blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 rounded-xl overflow-hidden bg-base-100 shadow-2xl border border-base-300/70">
                    {/* LEFT: Warm Yellow/Amber Promo Panel + Mobile App Mockup */}
                    <div className="lg:col-span-6 relative flex items-center justify-between gap-4 px-6 sm:px-8 py-8 bg-gradient-to-br from-[#fde047] via-[#facc15] to-[#f59e0b] text-neutral overflow-hidden">
                        {/* Decorative circles */}
                        <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/25 pointer-events-none" />

                        {/* Phone Mockup */}
                        <div className="relative z-10 shrink-0 w-36 sm:w-44 rounded-xl bg-neutral p-2 shadow-2xl border-2 border-neutral-800">
                            <div className="rounded-xl bg-base-100 overflow-hidden p-2.5 space-y-2.5">
                                <div className="flex items-center justify-between border-b border-base-300 pb-1.5">
                                    <span className="text-[11px] font-black tracking-tight text-primary">
                                        Course MasterBD
                                    </span>
                                    <span className="px-1.5 py-0.5 rounded-xl bg-amber-400 text-[9px] font-extrabold text-neutral">
                                        LIVE
                                    </span>
                                </div>

                                <div className="rounded-xl bg-primary/10 p-2 text-center">
                                    <p className="text-[10px] font-bold text-primary">
                                        Live Classes & Quizzes
                                    </p>
                                    <p className="text-[9px] text-base-content/70 mt-0.5">
                                        Mentor Q&A • Notes
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-1.5">
                                    <div className="rounded-xl bg-base-200 p-1.5 text-center">
                                        <p className="text-[10px] font-extrabold text-base-content">28+</p>
                                        <p className="text-[8px] text-base-content/65">Cohorts</p>
                                    </div>
                                    <div className="rounded-xl bg-base-200 p-1.5 text-center">
                                        <p className="text-[10px] font-extrabold text-base-content">18h</p>
                                        <p className="text-[8px] text-base-content/65">Support</p>
                                    </div>
                                </div>

                                <div className="rounded-xl bg-neutral text-white py-1.5 px-2 flex items-center justify-center gap-1 text-[9px] font-bold">
                                    <MdPlayCircleFilled className="text-amber-400 text-xs" />
                                    <span>Watch Demo</span>
                                </div>
                            </div>
                        </div>

                        {/* Promo Headline + Google Play Pill */}
                        <div className="relative z-10 flex-1 text-left space-y-3">
                            <div className="leading-[1.05] font-black text-neutral">
                                <p className="text-2xl sm:text-3xl">অ্যাপ-এই</p>
                                <p className="text-xl sm:text-2xl">এখন</p>
                                <p className="text-3xl sm:text-4xl tracking-tight">সবকিছু</p>
                            </div>

                            <a
                                href={androidUrl}
                                className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-neutral text-white border-2 border-amber-300 shadow-lg hover:scale-[1.02] transition-transform"
                            >
                                <FaGooglePlay className="text-emerald-400 text-lg shrink-0" />
                                <div className="leading-tight text-left">
                                    <span className="block text-[9px] uppercase tracking-wider text-white/75">
                                        Get it on
                                    </span>
                                    <span className="block text-xs font-bold">Google Play</span>
                                </div>
                            </a>
                        </div>
                    </div>

                    {/* RIGHT: Title, Subtitle & Store Buttons */}
                    <div className="lg:col-span-6 flex flex-col justify-center px-6 sm:px-10 py-8 sm:py-10 bg-base-100">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-base-content tracking-tight">
                            ডাউনলোড করুন Course MasterBD App
                        </h2>
                        <p className="text-sm sm:text-base text-base-content/75 mt-2 leading-relaxed">
                            লাইভ ক্লাসের বেস্ট এক্সপেরিয়েন্স পেতে, এখনই ডাউনলোড করুন Course MasterBD অ্যাপ
                        </p>

                        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            <a
                                href={androidUrl}
                                className="flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-base-200/80 hover:bg-primary/10 border border-base-300 hover:border-primary/40 text-base-content font-bold text-sm tracking-wide transition-all shadow-xs hover:shadow-md"
                            >
                                <FaGooglePlay className="text-emerald-500 text-base" />
                                <span>ANDROID</span>
                            </a>

                            <a
                                href={windowsUrl}
                                className="flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-base-200/80 hover:bg-secondary/10 border border-base-300 hover:border-secondary/40 text-base-content font-bold text-sm tracking-wide transition-all shadow-xs hover:shadow-md"
                            >
                                <FaWindows className="text-sky-500 text-base" />
                                <span>WINDOWS</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}