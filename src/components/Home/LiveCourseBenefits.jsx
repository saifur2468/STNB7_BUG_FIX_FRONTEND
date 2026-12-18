import { Link } from "react-router-dom";
import {
    Briefcase,
    FileCheck2,
    Headphones,
    Sparkles,
    ClipboardCheck,
    Video,
    ArrowRight,
    Users,
    TrendingUp,
    BookOpen,
} from "lucide-react";

const BENEFITS = [
    {
        title: "Dedicated Job Placement Team",
        description: "Personalized career guidance, mock interviews, and direct hiring referrals.",
        icon: Briefcase,
        color: "from-primary/20 to-primary/5 text-primary border-primary/25",
    },
    {
        title: "CV Builder & Expert CV Review",
        description: "Craft an ATS-friendly resume reviewed by industry professionals.",
        icon: FileCheck2,
        color: "from-secondary/20 to-secondary/5 text-secondary border-secondary/25",
    },
    {
        title: "18 Hours Live Support",
        description: "Get unstuck fast with dedicated mentor assistance on selected courses.",
        icon: Headphones,
        color: "from-accent/20 to-accent/5 text-accent border-accent/25",
        badge: "Selected Courses",
    },
    {
        title: "Special CV & Job Support in Pro Batch",
        description: "Priority portfolio audits, 1-on-1 feedback, and exclusive job alerts.",
        icon: Sparkles,
        color: "from-primary/20 to-secondary/10 text-primary border-primary/25",
        badge: "Pro Batch",
    },
    {
        title: "Live Tests to Evaluate Yourself",
        description: "Benchmark your progress with timed assessments and instant leaderboards.",
        icon: ClipboardCheck,
        color: "from-secondary/20 to-accent/10 text-secondary border-secondary/25",
    },
    {
        title: "Up to 3 Support Classes Daily",
        description: "Join live Q&A and debugging sessions every day on selected courses.",
        icon: Video,
        color: "from-accent/20 to-primary/10 text-accent border-accent/25",
        badge: "Selected Courses",
    },
];

const STATS = [
    {
        value: "9,000+",
        label: "Job Placements",
        icon: Briefcase,
        gradient: "from-primary to-secondary",
    },
    {
        value: "150,000+",
        label: "Active Learners",
        icon: Users,
        gradient: "from-secondary to-accent",
    },
    {
        value: "83%",
        label: "Completion Rate",
        icon: TrendingUp,
        gradient: "from-accent to-primary",
    },
    {
        value: "28",
        label: "Live Courses",
        icon: BookOpen,
        gradient: "from-primary via-secondary to-accent",
    },
];

export default function LiveCourseBenefits() {
    return (
        <section className="relative  p-6 sm:p-10 my-12 ">
            {/* Soft background glow */}
            <div className="absolute -top-24 -left-24 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-10">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div className="space-y-2">
                       
                            
                        <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-base-content">
                            What You Get in{" "}
                            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                                Live Courses
                            </span>
                        </h2>
                    </div>

                    <Link
                        to="/courses"
                        className="btn btn-sm sm:btn-md rounded-full border-0 text-white bg-gradient-to-r from-primary via-secondary to-accent hover:opacity-95 shadow-md gap-2 self-start sm:self-auto group"
                    >
                        View All
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* Benefits Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                    {BENEFITS.map((item) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={item.title}
                                className="group p-5 rounded-2xl bg-base-200/40 hover:bg-base-100 border border-base-300/70 hover:border-primary/40 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-3"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div
                                        className={`p-3 rounded-xl bg-gradient-to-br border ${item.color} group-hover:scale-105 transition-transform`}
                                    >
                                        <Icon className="w-6 h-6" />
                                    </div>

                                    {item.badge && (
                                        <span className="badge badge-sm bg-base-100 border-base-300 text-base-content/75 font-semibold">
                                            {item.badge}
                                        </span>
                                    )}
                                </div>

                                <div>
                                    <h3 className="font-bold text-base sm:text-lg text-base-content group-hover:text-primary transition-colors">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-base-content/70 mt-1 leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Stats Bar */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-base-300/80">
                    {STATS.map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <div
                                key={stat.label}
                                className="relative overflow-hidden p-5 rounded-2xl bg-base-200/50 border border-base-300/70 text-center hover:border-primary/30 transition-all"
                            >
                                <div className="flex justify-center mb-2">
                                    <span
                                        className={`inline-flex p-2 rounded-xl text-white bg-gradient-to-r ${stat.gradient} shadow-sm`}
                                    >
                                        <Icon className="w-4 h-4" />
                                    </span>
                                </div>
                                <p
                                    className={`text-2xl sm:text-3xl font-black bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}
                                >
                                    {stat.value}
                                </p>
                                <p className="text-xs sm:text-sm font-semibold text-base-content/75 mt-1">
                                    {stat.label}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}