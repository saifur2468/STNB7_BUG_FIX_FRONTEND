import React from "react";
import {
    FaCode,
    FaLaptopCode,
    FaUserTie,
    FaRocket,
} from "react-icons/fa";

const ROADMAP_STEPS = [
    {
        step: "01",
        title: "Enroll & Onboarding",
        description: "Pick your live cohort, join the mentor channel, and get the updated syllabus.",
        icon: FaCode,
    },
    {
        step: "02",
        title: "Live Classes & Projects",
        description: "Attend interactive sessions, solve assignments, and ship portfolio-ready apps.",
        icon: FaLaptopCode,
    },
    {
        step: "03",
        title: "CV Review & Mock Tests",
        description: "Take live evaluations, refine your resume, and practice technical interviews.",
        icon: FaUserTie,
    },
    {
        step: "04",
        title: "Placement & Growth",
        description: "Get referrals from the placement team and launch your career with confidence.",
        icon: FaRocket,
    },
];

export default function LearningRoadmap() {
    return (
        <section className="rounded-xl ">
            <div className="max-w-2xl mb-8">
                <span className="inline-block px-3 py-1 rounded-xl text-xs font-bold bg-primary/10 text-primary mb-2">
                    Learning Roadmap
                </span>
                <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-base-content">
                    How You Go From{" "}
                    <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                        Zero to Job-Ready
                    </span>
                </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {ROADMAP_STEPS.map((item) => {
                    const Icon = item.icon;
                    return (
                        <div
                            key={item.step}
                            className="rounded-xl bg-base-200/50 border border-base-300/70 p-5 flex flex-col gap-3 hover:border-primary/40 transition-colors"
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-black px-2.5 py-1 rounded-xl bg-primary/15 text-primary">
                                    STEP {item.step}
                                </span>
                                <Icon className="text-lg text-secondary" />
                            </div>
                            <h3 className="font-bold text-base text-base-content">{item.title}</h3>
                            <p className="text-sm text-base-content/75 leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}