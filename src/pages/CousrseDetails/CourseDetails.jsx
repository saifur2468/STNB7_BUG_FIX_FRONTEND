import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
    FaArrowLeft,
    FaBookOpen,
    FaCalendarAlt,
    FaCheckCircle,
    FaChalkboardTeacher,
    FaEdit,
    FaPlayCircle,
    FaPlus,
    FaShieldAlt,
    FaVideo,
} from "react-icons/fa";
import {
    fetchCourseById,
    clearCurrentCourse,
} from "../../store/slices/coursesSlice";
import { enrollCourseAsync, clearSuccess } from "../../store/slices/enrollmentSlice";
import { getMeAsync } from "../../store/slices/authSlice";

export default function CourseDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { currentCourse, detailLoading, error: courseError } = useSelector((state) => state.courses);
    const { enrolling, error: enrollError, success, enrollments: myEnrollments } = useSelector((state) => state.enrollment);
    const { user, token, isAuthenticated } = useSelector((state) => state.auth);
    const [selectedBatchId, setSelectedBatchId] = useState(null);

    useEffect(() => {
        dispatch(fetchCourseById(id));
        return () => dispatch(clearCurrentCourse());
    }, [id, dispatch]);

    useEffect(() => {
        if (token && !user) {
            dispatch(getMeAsync());
        }
    }, [token, user, dispatch]);

    const isCreator = user && currentCourse && user._id === currentCourse.instructorId;
    const isAdmin = user && user.role === "admin";
    const cannotEnroll = isAdmin || isCreator;

    const alreadyEnrolled = !!myEnrollments?.find((e) => e.course?._id === id);

    const handleEnroll = async () => {
        if (!user && token) {
            try {
                await dispatch(getMeAsync()).unwrap();
            } catch {
                // ignore, will redirect to login below
            }
        }

        if (!user && !isAuthenticated) {
            navigate("/login");
            return;
        }

        if (cannotEnroll) return;

        dispatch(
            enrollCourseAsync({
                courseId: id,
                batchId: selectedBatchId !== null ? selectedBatchId.toString() : null,
            })
        );
    };

    useEffect(() => {
        if (success) {
            const timer = setTimeout(() => {
                navigate("/student");
                dispatch(clearSuccess());
            }, 1500);
            return () => clearTimeout(timer);
        }
    }, [success, navigate, dispatch]);

    if (detailLoading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
        );
    }

    if (courseError || !currentCourse) {
        return (
            <div className="max-w-3xl mx-auto py-10">
                <div className="alert alert-error rounded-xl shadow-md">
                    <span>{courseError || "Course not found"}</span>
                </div>
            </div>
        );
    }

    const course = currentCourse;
    const totalModules = course.syllabus?.length || 0;
    const totalLessons =
        course.syllabus?.reduce((sum, mod) => sum + (mod.lessons?.length || 0), 0) || 0;
    const formattedPrice = (course.price * 100).toLocaleString();

    const renderEnrollAction = () => {
        if (isAdmin) {
            return (
                <Link
                    to={`/admin/courses/edit/${id}`}
                    className="btn w-full rounded-xl border-0 text-white bg-gradient-to-r from-primary via-secondary to-accent gap-2 shadow-md"
                >
                    <FaEdit /> Manage Course
                </Link>
            );
        }
        if (cannotEnroll) {
            return (
                <div className="alert alert-info rounded-xl text-sm">
                    <span>Course creators cannot enroll in their own courses.</span>
                </div>
            );
        }
        if (success) {
            return (
                <div className="alert alert-success rounded-xl text-sm font-medium">
                    <FaCheckCircle />
                    <span>{success}</span>
                </div>
            );
        }
        if (enrollError) {
            return (
                <div className="alert alert-error rounded-xl text-sm">
                    <span>{enrollError}</span>
                </div>
            );
        }
        if (alreadyEnrolled) {
            return (
                <button
                    type="button"
                    onClick={() => navigate("/student")}
                    className="btn w-full rounded-xl btn-outline border-primary text-primary hover:bg-primary hover:text-white gap-2"
                >
                    <FaCheckCircle /> Go to Dashboard
                </button>
            );
        }
        return (
            <button
                type="button"
                onClick={handleEnroll}
                disabled={enrolling}
                className="btn w-full rounded-xl border-0 text-white bg-gradient-to-r from-primary via-secondary to-accent hover:opacity-95 shadow-lg shadow-primary/25 font-bold gap-2"
            >
                {enrolling ? (
                    <>
                        <span className="loading loading-spinner loading-sm"></span>
                        Enrolling...
                    </>
                ) : (
                    "Enroll Now"
                )}
            </button>
        );
    };

    return (
        <div className="max-w-6xl mx-auto space-y-6 pb-10">
            {/* Back Link */}
            <div>
                <Link
                    to="/courses"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-base-content/75 hover:text-primary transition-colors"
                >
                    <FaArrowLeft className="text-xs" />
                    <span>Back to Courses</span>
                </Link>
            </div>

            {/* Hero Banner */}
            <section className="relative overflow-hidden rounded-xl border border-base-300/80 bg-gradient-to-br from-primary/15 via-base-100 to-secondary/15 p-6 sm:p-10 shadow-xl">
                <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary/15 blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-accent/15 blur-3xl pointer-events-none" />

                <div className="relative z-10 max-w-3xl space-y-4">
                    <div className="flex flex-wrap gap-2">
                        {course.tags?.map((tag, i) => (
                            <span
                                key={i}
                                className="px-3 py-1 rounded-xl text-xs font-bold bg-base-100/90 border border-primary/30 text-primary shadow-xs"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-base-content break-words">
                        {course.title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-4 pt-1 text-sm text-base-content/80">
                        <span className="inline-flex items-center gap-2 font-semibold">
                            <FaChalkboardTeacher className="text-primary text-base" />
                            {course.instructorName}
                        </span>
                        {totalModules > 0 && (
                            <span className="inline-flex items-center gap-2">
                                <FaBookOpen className="text-secondary" />
                                {totalModules} Modules • {totalLessons} Lessons
                            </span>
                        )}
                    </div>
                </div>
            </section>

            {/* Main Grid: Content + Sticky Enrollment Card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* LEFT / MAIN COLUMN */}
                <div className="lg:col-span-8 space-y-6">
                    {/* Description Card */}
                    <div className="rounded-xl bg-base-100 border border-base-300/80 p-5 sm:p-7 shadow-sm">
                        <h2 className="text-xl font-extrabold text-base-content mb-3">
                            Course Description
                        </h2>
                        <p className="text-sm sm:text-base text-base-content/80 leading-relaxed whitespace-pre-line">
                            {course.description}
                        </p>
                    </div>

                    {/* Batches Selector */}
                    {course.batches && course.batches.length > 0 && (
                        <div className="rounded-xl bg-base-100 border border-base-300/80 p-5 sm:p-7 shadow-sm">
                            <div className="flex items-center justify-between gap-2 mb-4">
                                <h2 className="text-xl font-extrabold text-base-content">
                                    Available Batches
                                </h2>
                                {selectedBatchId !== null && (
                                    <span className="badge border-0 bg-primary/15 text-primary font-semibold">
                                        Batch Selected
                                    </span>
                                )}
                            </div>

                            <div className="space-y-2.5">
                                {course.batches.map((batch, idx) => {
                                    const isSelected = selectedBatchId === idx;
                                    return (
                                        <div
                                            key={idx}
                                            onClick={() => setSelectedBatchId(isSelected ? null : idx)}
                                            className={`flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 p-4 rounded-xl cursor-pointer border transition-all ${
                                                isSelected
                                                    ? "bg-primary/10 border-primary ring-1 ring-primary/40 shadow-xs"
                                                    : "bg-base-200/45 border-base-300/70 hover:bg-base-200/80"
                                            }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <input
                                                    type="radio"
                                                    checked={isSelected}
                                                    onChange={() => setSelectedBatchId(isSelected ? null : idx)}
                                                    className="radio radio-primary radio-sm"
                                                    onClick={(e) => e.stopPropagation()}
                                                />
                                                <span className="font-bold text-base-content">
                                                    {batch.name}
                                                </span>
                                            </div>
                                            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-base-content/75 font-medium">
                                                <FaCalendarAlt className="text-secondary" />
                                                {batch.startDate
                                                    ? `Start: ${new Date(batch.startDate).toLocaleDateString()}`
                                                    : "Schedule TBA"}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Syllabus: Enrolled or Admin */}
                    {(alreadyEnrolled || isAdmin) && course.syllabus && course.syllabus.length > 0 && (
                        <div className="rounded-xl bg-base-100 border border-base-300/80 p-5 sm:p-7 shadow-sm">
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4">
                                <h2 className="text-xl font-extrabold text-base-content">
                                    Course Syllabus
                                </h2>
                                {isAdmin && (
                                    <Link
                                        to={`/admin/courses/edit/${id}`}
                                        className="btn btn-sm rounded-xl btn-primary gap-2"
                                    >
                                        <FaEdit /> Edit Syllabus
                                    </Link>
                                )}
                            </div>

                            <div className="space-y-3">
                                {course.syllabus.map((module, modIdx) => (
                                    <div
                                        key={module._id || modIdx}
                                        className="collapse collapse-arrow rounded-xl border border-base-300/80 bg-base-200/35"
                                    >
                                        <input type="checkbox" defaultChecked={modIdx === 0} />
                                        <div className="collapse-title font-bold text-base-content">
                                            {module.title}
                                        </div>
                                        <div className="collapse-content">
                                            <ul className="space-y-2 pt-2">
                                                {module.lessons?.map((lesson, lesIdx) => (
                                                    <li
                                                        key={lesson._id || lesIdx}
                                                        className="flex items-start gap-3 p-3 rounded-xl bg-base-100 border border-base-300/60"
                                                    >
                                                        <span className="badge badge-primary badge-sm mt-1">
                                                            {lesIdx + 1}
                                                        </span>
                                                        <div className="flex-1 min-w-0">
                                                            <p className="font-semibold text-sm text-base-content">
                                                                {lesson.title}
                                                            </p>
                                                            <div className="flex flex-wrap items-center gap-3 mt-1.5">
                                                                {lesson.videoUrl && (
                                                                    <a
                                                                        href={lesson.videoUrl}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        className="inline-flex items-center gap-1.5 text-primary text-xs sm:text-sm font-semibold hover:underline"
                                                                    >
                                                                        <FaPlayCircle /> Watch Video
                                                                    </a>
                                                                )}
                                                                {lesson.liveClassLink && (
                                                                    <a
                                                                        href={lesson.liveClassLink}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-error hover:underline"
                                                                    >
                                                                        <FaVideo /> Live Class
                                                                        {lesson.liveClassDate && (
                                                                            <span className="text-base-content/65 font-normal">
                                                                                ({new Date(lesson.liveClassDate).toLocaleString()})
                                                                            </span>
                                                                        )}
                                                                    </a>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Locked Syllabus Notice */}
                    {!alreadyEnrolled && !isAdmin && course.syllabus && course.syllabus.length > 0 && (
                        <div className="rounded-xl bg-base-100 border border-base-300/80 p-5 sm:p-7 shadow-sm">
                            <h2 className="text-xl font-extrabold text-base-content mb-3">
                                Course Syllabus
                            </h2>
                            <div className="alert alert-info rounded-xl text-sm">
                                <span>
                                    Enroll in this course to unlock the full curriculum, video lessons, and live sessions.
                                </span>
                            </div>
                        </div>
                    )}

                    {/* Admin Empty Syllabus CTA */}
                    {isAdmin && (!course.syllabus || course.syllabus.length === 0) && (
                        <div className="rounded-xl bg-base-100 border border-base-300/80 p-5 sm:p-7 shadow-sm">
                            <h2 className="text-xl font-extrabold text-base-content mb-3">
                                Course Syllabus
                            </h2>
                            <div className="alert alert-warning rounded-xl text-sm">
                                <span>No syllabus added yet. Add modules and lessons to get started.</span>
                            </div>
                            <Link
                                to={`/admin/courses/edit/${id}`}
                                className="btn rounded-xl btn-primary mt-4 gap-2"
                            >
                                <FaPlus /> Add Syllabus
                            </Link>
                        </div>
                    )}
                </div>

                {/* RIGHT / STICKY ENROLLMENT CARD */}
                <aside className="lg:col-span-4 lg:sticky lg:top-24">
                    <div className="rounded-xl bg-base-100 border border-base-300/80 p-6 shadow-xl space-y-5">
                        <div className="space-y-1">
                            <span className="text-xs font-bold uppercase tracking-wider text-base-content/60">
                                Course Fee
                            </span>
                            <p className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                                ৳ {formattedPrice}
                            </p>
                        </div>

                        {renderEnrollAction()}

                        <div className="border-t border-base-300/70 pt-4 space-y-2.5 text-sm text-base-content/80">
                            <div className="flex items-center gap-2.5">
                                <FaCheckCircle className="text-emerald-500 shrink-0" />
                                <span>Structured modules & recorded backups</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <FaCheckCircle className="text-emerald-500 shrink-0" />
                                <span>Mentor Q&A & live evaluations</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <FaShieldAlt className="text-primary shrink-0" />
                                <span>Completion certificate included</span>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
}