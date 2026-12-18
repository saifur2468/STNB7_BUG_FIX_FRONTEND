import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaPlus, FaTimes, FaUserTie } from "react-icons/fa";

const FAQS = [
    {
        q: "Do I need prior coding experience to join?",
        a: "Beginner-friendly cohorts start from fundamentals, while track-specific bootcamps mention prerequisites clearly on the course page.",
    },
    {
        q: "How do support classes and live tests work?",
        a: "Selected courses offer scheduled daily support slots and timed live assessments so you can clear blockers before moving on.",
    },
    {
        q: "Can I pay in installments or switch batches?",
        a: "Yes—installment options and one-time batch deferral requests are available before the early modules lock in.",
    },
    {
        q: "Will I get a certificate and job placement help?",
        a: "Completing required projects and exams unlocks your certificate, and Pro Batch learners get dedicated CV and interview prep.",
    },
    {
        q: "How do I choose between Web, App, UI/UX, and Cyber Security?",
        a: "Check each syllabus on the Courses page or book a quick counseling call with our mentors to match your goals.",
    },
];

export default function FAQSection({
    mentorName = "Course MasterBD Advisor",
    advisorLink = "/contact",
}) {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section className="relative   p-6 sm:p-10 my-12 border-2 rounded-xl " >
            {/* Soft warm radial glow like the reference */}
            <div className="absolute -left-24 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />
            <div className="absolute -right-24 top-10 w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                {/* LEFT COLUMN: Heading + Book a Call Card */}
                <div className="lg:col-span-5 space-y-6">
                    <div>
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-base-content/70 mb-2">
                            <span className="w-2 h-2 rounded-full bg-orange-500 inline-block" />
                            <span>FAQs</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-base-content leading-tight">
                            Frequently Asked Questions
                        </h2>
                    </div>

                    <div className="rounded-xl bg-base-100/90 backdrop-blur border border-base-300/80 p-6 shadow-md space-y-4">
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500/20 to-amber-400/20 border border-orange-500/30 flex items-center justify-center text-orange-500 shadow-sm">
                            <FaUserTie className="text-2xl" aria-label={mentorName} />
                        </div>

                        <div className="space-y-1.5">
                            <h3 className="text-xl font-extrabold text-base-content">
                                Book a 15 min call
                            </h3>
                            <p className="text-sm text-base-content/70 leading-relaxed">
                                If you have any questions, just book a 15-minute call with Course MasterBD before subscribing.
                            </p>
                        </div>

                        <Link
                            to={advisorLink}
                            className="btn w-full rounded-xl border-0 bg-gradient-to-r from-[#ff5a36] to-[#f97316] hover:opacity-95 text-white font-bold shadow-md shadow-orange-500/25"
                        >
                            Book a Free Call
                        </Link>
                    </div>
                </div>

                {/* RIGHT COLUMN: Accordion Cards with + / × */}
                <div className="lg:col-span-7 space-y-3">
                    {FAQS.map((item, idx) => {
                        const isOpen = openIndex === idx;
                        return (
                            <div
                                key={item.q}
                                className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                                    isOpen
                                        ? "bg-base-100 border-base-300 shadow-md"
                                        : "bg-base-200/45 border-base-300/70 hover:bg-base-200/70"
                                }`}
                            >
                                <button
                                    type="button"
                                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                                    aria-expanded={isOpen}
                                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-bold text-sm sm:text-base text-base-content"
                                >
                                    <span>{item.q}</span>
                                    <span className="shrink-0 text-base-content/70">
                                        {isOpen ? (
                                            <FaTimes className="text-sm" />
                                        ) : (
                                            <FaPlus className="text-sm" />
                                        )}
                                    </span>
                                </button>

                                {isOpen && (
                                    <div className="px-5 pb-4 text-sm text-base-content/75 leading-relaxed">
                                        {item.a}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}