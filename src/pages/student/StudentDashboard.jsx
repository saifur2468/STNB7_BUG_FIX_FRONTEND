import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMyEnrollments } from "../../store/slices/enrollmentSlice";
import { Link } from "react-router-dom";
import { getQuizStats } from "../../services/quiz.api";
import { getAssignmentStats } from "../../services/assignment.api";
import { getCourseById } from "../../services/courses.api";

/* ---------- helpers ---------- */

const createLessonMap = (courseData) => {
    const map = {};
    courseData?.syllabus?.forEach((module) => {
        module.lessons?.forEach((lesson) => {
            map[String(lesson._id)] = lesson.title;
        });
    });
    return map;
};

const countLessons = (courseData) =>
    courseData?.syllabus?.reduce((acc, m) => acc + (m.lessons?.length || 0), 0) || 0;

const gradeTone = (value) =>
    value >= 70 ? "text-success" : value >= 50 ? "text-warning" : "text-error";

const formatDate = (value) => (value ? new Date(value).toLocaleDateString() : "—");

/* ---------- small pieces ---------- */

function LessonStrip({ completed, total, percent }) {
    // One segment per lesson when we know the lesson count, otherwise a plain bar
    if (total > 0 && total <= 40) {
        return (
            <div className="flex gap-1" role="img" aria-label={`${completed} of ${total} lessons completed`}>
                {Array.from({ length: total }, (_, i) => (
                    <span
                        key={i}
                        className={`h-2 flex-1 rounded-sm ${i < completed ? "bg-primary" : "bg-base-300"}`}
                    />
                ))}
            </div>
        );
    }
    return (
        <div className="h-2 w-full rounded-sm bg-base-300 overflow-hidden" role="img" aria-label={`${percent}% complete`}>
            <div className="h-full bg-primary transition-all" style={{ width: `${percent}%` }} />
        </div>
    );
}

function Figure({ label, value, note }) {
    return (
        <div className="flex-1 min-w-[9rem] py-3 sm:px-5 first:sm:pl-0">
            <p className="text-sm text-base-content/60">{label}</p>
            <p className="text-3xl font-semibold tabular-nums mt-1">{value}</p>
            {note && <p className="text-xs text-base-content/60 mt-1">{note}</p>}
        </div>
    );
}

/* ---------- main ---------- */

export default function StudentDashboard() {
    const dispatch = useDispatch();
    const { enrollments, loading, error } = useSelector((state) => state.enrollment);
    const { currentCourse } = useSelector((state) => state.courses);

    const [expandedCourse, setExpandedCourse] = useState(null);
    const [courseStats, setCourseStats] = useState({}); // { courseId: { quizStats, assignmentStats, courseData, lessonMap } }
    const [loadingStats, setLoadingStats] = useState({});

    useEffect(() => {
        dispatch(fetchMyEnrollments());
    }, [dispatch]);

    const getLessonTitle = (courseId, lessonId) =>
        courseStats[courseId]?.lessonMap?.[String(lessonId)] || "Lesson";

    const loadCourseStats = async (courseId, forceRefresh = false) => {
        if (courseStats[courseId] && !forceRefresh) return;
        if (loadingStats[courseId]) return;

        setLoadingStats((prev) => ({ ...prev, [courseId]: true }));

        try {
            let courseData = courseStats[courseId]?.courseData;

            if (!courseData || forceRefresh) {
                try {
                    if (currentCourse?._id === courseId) {
                        courseData = currentCourse;
                    } else {
                        const res = await getCourseById(courseId);
                        courseData = res.data;
                    }
                } catch (err) {
                    console.error("Failed to fetch course:", err);
                    if (!courseData) courseData = null;
                }
            }

            const [quizRes, assignmentRes] = await Promise.all([
                getQuizStats(courseId).catch((err) => {
                    console.error("Quiz stats error:", err);
                    return { data: { average: 0, totalQuizzes: 0, submissions: [] } };
                }),
                getAssignmentStats(courseId).catch((err) => {
                    console.error("Assignment stats error:", err);
                    return { data: { average: 0, totalAssignments: 0, reviewedCount: 0, submissions: [] } };
                }),
            ]);

            setCourseStats((prev) => ({
                ...prev,
                [courseId]: {
                    quizStats: quizRes.data,
                    assignmentStats: assignmentRes.data,
                    courseData,
                    lessonMap: courseData ? createLessonMap(courseData) : {},
                },
            }));
        } catch (err) {
            console.error("Failed to load course stats:", err);
        } finally {
            setLoadingStats((prev) => ({ ...prev, [courseId]: false }));
        }
    };

    const handleExpandCourse = (courseId) => {
        if (expandedCourse === courseId) {
            setExpandedCourse(null);
        } else {
            setExpandedCourse(courseId);
            loadCourseStats(courseId, false);
        }
    };

    const handleRefreshStats = (courseId) => {
        setCourseStats((prev) => {
            const next = { ...prev };
            delete next[courseId];
            return next;
        });
        loadCourseStats(courseId, true);
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }

    const hasEnrollments = enrollments && enrollments.length > 0;

    return (
        <div className="container mx-auto max-w-5xl px-4 py-8 sm:py-12">
            {/* Page header */}
            <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b-2 border-base-content">
                <div>
                    <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">My courses</h1>
                    <p className="mt-2 text-base-content/70">
                        {hasEnrollments
                            ? `You are enrolled in ${enrollments.length} course${enrollments.length !== 1 ? "s" : ""}.`
                            : "Courses you enroll in will show up here."}
                    </p>
                </div>
                <Link to="/" className="btn btn-neutral w-full sm:w-auto">
                    Find a course
                </Link>
            </header>

            {error && (
                <div role="alert" className="alert alert-error mt-6">
                    <span>{error}</span>
                </div>
            )}

            {!hasEnrollments ? (
                <div className="py-20 max-w-md">
                    <h2 className="text-xl font-semibold">You have no courses yet</h2>
                    <p className="mt-2 text-base-content/70">
                        Pick a course from the catalog and it will appear here with your progress and grades.
                    </p>
                    <Link to="/" className="btn btn-primary mt-6">
                        Browse courses
                    </Link>
                </div>
            ) : (
                <ul className="divide-y divide-base-300">
                    {enrollments.map((enrollment) => {
                        const courseId = enrollment.course?._id;
                        const isExpanded = expandedCourse === courseId;
                        const stats = courseStats[courseId];
                        const isLoading = loadingStats[courseId];

                        const completed = enrollment.progress?.completedLessons?.length || 0;
                        const totalLessons = countLessons(stats?.courseData);
                        const percent =
                            totalLessons > 0
                                ? Math.round((completed / totalLessons) * 100)
                                : Math.round(enrollment.progress?.percent || 0);

                        const quizAvg = stats?.quizStats?.average || 0;
                        const quizCount = stats?.quizStats?.totalQuizzes || 0;
                        const assignAvg = stats?.assignmentStats?.average || 0;
                        const assignReviewed = stats?.assignmentStats?.reviewedCount || 0;
                        const gradedTotal = quizCount + assignReviewed;
                        const overall =
                            gradedTotal === 0
                                ? "N/A"
                                : `${Math.round((quizAvg * quizCount + assignAvg * assignReviewed) / gradedTotal)}%`;

                        const quizSubs = stats?.quizStats?.submissions || [];
                        const assignSubs = stats?.assignmentStats?.submissions || [];

                        return (
                            <li key={enrollment._id} className="py-8">
                                {/* Course row */}
                                <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-start">
                                    <div className="min-w-0">
                                        <h2 className="text-xl sm:text-2xl font-semibold break-words">
                                            {enrollment.course?.title}
                                        </h2>
                                        <p className="text-sm text-base-content/60 mt-1">
                                            Taught by {enrollment.course?.instructorName}
                                        </p>

                                        <div className="mt-5 max-w-xl">
                                            <div className="flex items-baseline justify-between mb-2">
                                                <p className="text-sm text-base-content/70">
                                                    {totalLessons > 0
                                                        ? `${completed} of ${totalLessons} lessons done`
                                                        : completed > 0
                                                        ? `${completed} lesson${completed !== 1 ? "s" : ""} done`
                                                        : "Not started"}
                                                </p>
                                                <p className="text-2xl font-semibold tabular-nums">{percent}%</p>
                                            </div>
                                            <LessonStrip completed={completed} total={totalLessons} percent={percent} />
                                        </div>
                                    </div>

                                    <div className="flex gap-2 md:flex-col md:w-36">
                                        <Link to={`/courses/${courseId}/player`} className="btn btn-primary flex-1">
                                            Continue
                                        </Link>
                                        <button
                                            onClick={() => handleExpandCourse(courseId)}
                                            className="btn btn-ghost border-base-300 flex-1"
                                            aria-expanded={isExpanded}
                                        >
                                            {isExpanded ? "Hide grades" : "View grades"}
                                        </button>
                                    </div>
                                </div>

                                {/* Grades panel */}
                                {isExpanded && (
                                    <div className="mt-8 border-l-4 border-primary pl-4 sm:pl-6">
                                        {isLoading ? (
                                            <div className="flex justify-center py-10">
                                                <span className="loading loading-spinner"></span>
                                            </div>
                                        ) : stats ? (
                                            <div className="space-y-8">
                                                <div className="flex items-start justify-between gap-4">
                                                    <div className="flex flex-wrap flex-1 sm:divide-x divide-base-300">
                                                        <Figure
                                                            label="Quiz average"
                                                            value={`${quizAvg}%`}
                                                            note={`${quizCount} quiz${quizCount !== 1 ? "zes" : ""} taken`}
                                                        />
                                                        <Figure
                                                            label="Assignment average"
                                                            value={`${assignAvg}%`}
                                                            note={`${assignReviewed} of ${
                                                                stats.assignmentStats?.totalAssignments || 0
                                                            } reviewed`}
                                                        />
                                                        <Figure label="Overall grade" value={overall} note="Weighted by number of graded items" />
                                                    </div>
                                                    <button
                                                        onClick={() => handleRefreshStats(courseId)}
                                                        className="btn btn-sm btn-ghost"
                                                    >
                                                        Refresh
                                                    </button>
                                                </div>

                                                {/* Quizzes */}
                                                <section>
                                                    <h3 className="text-lg font-semibold mb-3">Quizzes</h3>
                                                    {quizSubs.length > 0 ? (
                                                        <div className="overflow-x-auto">
                                                            <table className="table">
                                                                <thead>
                                                                    <tr>
                                                                        <th>Lesson</th>
                                                                        <th>Correct</th>
                                                                        <th>Submitted</th>
                                                                        <th className="text-right">Score</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {quizSubs.map((quiz, idx) => (
                                                                        <tr key={quiz._id || idx}>
                                                                            <td className="font-medium">
                                                                                {getLessonTitle(courseId, quiz.lessonId)}
                                                                            </td>
                                                                            <td className="tabular-nums">
                                                                                {quiz.score} / {quiz.total}
                                                                            </td>
                                                                            <td className="text-base-content/70">
                                                                                {formatDate(quiz.submittedAt)}
                                                                            </td>
                                                                            <td
                                                                                className={`text-right text-lg font-semibold tabular-nums ${gradeTone(
                                                                                    quiz.percent
                                                                                )}`}
                                                                            >
                                                                                {quiz.percent}%
                                                                            </td>
                                                                        </tr>
                                                                    ))}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    ) : (
                                                        <p className="text-base-content/70">
                                                            No quizzes taken yet. Finish a lesson quiz and your score will appear here.
                                                        </p>
                                                    )}
                                                </section>

                                                {/* Assignments */}
                                                <section>
                                                    <h3 className="text-lg font-semibold mb-3">Assignments</h3>
                                                    {assignSubs.length > 0 ? (
                                                        <ul className="divide-y divide-base-300">
                                                            {assignSubs.map((assignment, idx) => {
                                                                const reviewed = assignment.status === "reviewed";
                                                                const hasGrade =
                                                                    assignment.grade !== null && assignment.grade !== undefined;
                                                                return (
                                                                    <li key={assignment._id || idx} className="py-4 first:pt-0">
                                                                        <div className="flex justify-between items-start gap-4">
                                                                            <div className="min-w-0">
                                                                                <p className="font-medium break-words">
                                                                                    {getLessonTitle(courseId, assignment.lessonId)}
                                                                                </p>
                                                                                <p className="text-sm text-base-content/60 mt-1">
                                                                                    Submitted {formatDate(assignment.submittedAt)}
                                                                                    {reviewed && assignment.reviewedAt
                                                                                        ? `, reviewed ${formatDate(assignment.reviewedAt)}`
                                                                                        : ""}
                                                                                </p>
                                                                            </div>
                                                                            <div className="text-right shrink-0">
                                                                                <span
                                                                                    className={`badge badge-sm ${
                                                                                        reviewed ? "badge-success" : "badge-warning"
                                                                                    }`}
                                                                                >
                                                                                    {reviewed ? "Reviewed" : "Waiting for review"}
                                                                                </span>
                                                                                {hasGrade && (
                                                                                    <p
                                                                                        className={`text-2xl font-semibold tabular-nums mt-1 ${gradeTone(
                                                                                            assignment.grade
                                                                                        )}`}
                                                                                    >
                                                                                        {assignment.grade}%
                                                                                    </p>
                                                                                )}
                                                                            </div>
                                                                        </div>

                                                                        <div className="mt-3 text-sm">
                                                                            <p className="text-base-content/60">Your answer</p>
                                                                            {assignment.answerType === "link" ? (
                                                                                <a
                                                                                    href={assignment.answer}
                                                                                    target="_blank"
                                                                                    rel="noopener noreferrer"
                                                                                    className="link link-primary break-all"
                                                                                >
                                                                                    {assignment.answer}
                                                                                </a>
                                                                            ) : (
                                                                                <p className="bg-base-200 rounded p-3 mt-1 whitespace-pre-wrap">
                                                                                    {assignment.answer}
                                                                                </p>
                                                                            )}
                                                                        </div>

                                                                        {assignment.reviewNotes && (
                                                                            <blockquote className="mt-3 border-l-2 border-info pl-3 text-sm">
                                                                                <p className="text-base-content/60">
                                                                                    Feedback from {assignment.reviewer?.name || "your instructor"}
                                                                                </p>
                                                                                <p className="mt-1">{assignment.reviewNotes}</p>
                                                                            </blockquote>
                                                                        )}
                                                                    </li>
                                                                );
                                                            })}
                                                        </ul>
                                                    ) : (
                                                        <p className="text-base-content/70">
                                                            No assignments submitted yet. Submit one in the course to get a grade and feedback.
                                                        </p>
                                                    )}
                                                </section>
                                            </div>
                                        ) : (
                                            <p className="py-4 text-base-content/70">
                                                Grades could not be loaded. Select "View grades" again to retry.
                                            </p>
                                        )}
                                    </div>
                                )}
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}