import React from "react";
import { Link } from "react-router-dom";
import { FaCheckCircle, FaMinusCircle } from "react-icons/fa";

const COURSE_PRICING = [
    {
        name: "UI/UX Design",
        price: "৳5,500",
        cadence: "per course",
        ctaText: "Get started",
        ctaLink: "/register?course=ui-ux",
        popular: false,
        featuresIntro: "Everything you need to start designing...",
        features: [
            { text: "Figma & Design Systems", included: true },
            { text: "Wireframing & Prototyping", included: true },
            { text: "3 Portfolio Case Studies", included: true },
            { text: "Live Coding Sessions", included: false },
            { text: "Job Placement Support", included: true },
        ],
    },
    {
        name: "Web Development",
        price: "৳6,500",
        cadence: "per course",
        ctaText: "Get started",
        ctaLink: "/register?course=web-dev",
        popular: true,
        featuresIntro: "Full-stack MERN & Next.js track plus...",
        features: [
            { text: "React, Next.js & TypeScript", included: true },
            { text: "Node.js, Express & PostgreSQL", included: true },
            { text: "5 Real-World Live Projects", included: true },
            { text: "18h Daily Live Support", included: true },
            { text: "Priority CV & Job Placement", included: true },
        ],
    },
    {
        name: "App Development",
        price: "৳7,000",
        cadence: "per course",
        ctaText: "Get started",
        ctaLink: "/register?course=app-dev",
        popular: false,
        featuresIntro: "Cross-platform mobile apps plus...",
        features: [
            { text: "React Native & Flutter Basics", included: true },
            { text: "REST API & Firebase Integration", included: true },
            { text: "Play Store Deployment Guide", included: true },
            { text: "3 Complete Mobile Apps", included: true },
            { text: "Live Mentor Q&A Support", included: true },
        ],
    },
    {
        name: "Networking & Cyber Security",
        price: "৳8,500",
        cadence: "per course",
        ctaText: "Get started",
        ctaLink: "/register?course=cyber-security",
        popular: false,
        featuresIntro: "Enterprise networking & security plus...",
        features: [
            { text: "TCP/IP, Routing & Firewall Labs", included: true },
            { text: "Ethical Hacking Fundamentals", included: true },
            { text: "Vulnerability & Pentest Tools", included: true },
            { text: "Hands-on SOC Simulations", included: true },
            { text: "Certification Exam Prep", included: true },
        ],
    },
];

export default function PricingSection() {
    return (
        <section className="my-12 py-10 px-4 sm:px-6  ">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-10">
                    <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-base-content">
                        Course Pricing Plans
                    </h2>
                    <p className="text-sm sm:text-base text-base-content/70 mt-2">
                        Choose your career track on Course MasterBD and start learning with live mentors.
                    </p>
                </div>

                {/* 4-Column Pricing Cards (matching reference image style) */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
                    {COURSE_PRICING.map((course) => (
                        <div
                            key={course.name}
                            className={`relative flex flex-col bg-base-100 rounded-xl border transition-all duration-200 hover:shadow-xl ${
                                course.popular
                                    ? "border-neutral shadow-lg ring-1 ring-neutral/10"
                                    : "border-base-300 shadow-sm"
                            }`}
                        >
                            {/* Floating "Most popular" badge */}
                            {course.popular && (
                                <span className="absolute -top-3 right-4 px-3 py-1 rounded-xl bg-neutral text-neutral-content text-xs font-semibold shadow-md">
                                    Most popular
                                </span>
                            )}

                            {/* Top Section: Title, Price, CTA Button */}
                            <div className="p-6 space-y-5">
                                <h3 className="text-base font-bold text-base-content">
                                    {course.name}
                                </h3>

                                <div className="flex items-baseline gap-1.5">
                                    <span className="text-4xl font-black tracking-tight text-base-content">
                                        {course.price}
                                    </span>
                                    <span className="text-xs font-medium text-base-content/60">
                                        {course.cadence}
                                    </span>
                                </div>

                                <Link
                                    to={course.ctaLink}
                                    className={`btn btn-sm sm:btn-md w-full rounded-xl font-semibold ${
                                        course.popular
                                            ? "bg-neutral text-neutral-content hover:bg-neutral/90 border-0"
                                            : "bg-base-200 text-base-content hover:bg-base-300 border border-base-300/60"
                                    }`}
                                >
                                    {course.ctaText}
                                </Link>
                            </div>

                            {/* Divider */}
                            <div className="border-t border-base-300/80" />

                            {/* Bottom Section: Features List */}
                            <div className="p-6 flex-1 flex flex-col gap-3">
                                <p className="text-xs font-extrabold uppercase tracking-wider text-base-content">
                                    Features
                                </p>
                                <p className="text-xs text-base-content/65 mb-1">
                                    {course.featuresIntro}
                                </p>

                                <ul className="space-y-3">
                                    {course.features.map((feat) => (
                                        <li
                                            key={feat.text}
                                            className={`flex items-start gap-2.5 text-sm ${
                                                feat.included
                                                    ? "text-base-content/85"
                                                    : "text-base-content/45"
                                            }`}
                                        >
                                            {feat.included ? (
                                                <FaCheckCircle className="text-neutral text-base mt-0.5 shrink-0" />
                                            ) : (
                                                <FaMinusCircle className="text-base-content/30 text-base mt-0.5 shrink-0" />
                                            )}
                                            <span>{feat.text}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}