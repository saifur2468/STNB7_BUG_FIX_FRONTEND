import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    id: "item1",
    badge: "Live Interactive Classes",
    title: "Learn In-Demand Skills from Industry Experts",
    description:
      "Join live cohorts, ask questions in real time, and build real-world projects to accelerate your tech career.",
    ctaText: "Explore Courses",
    ctaLink: "/courses",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80",
    alt: "Students collaborating with laptops in a modern learning space",
  },
  {
    id: "item2",
    badge: "Hands-On Coding",
    title: "Build Real-World Projects & Strong Portfolios",
    description:
      "Go beyond theory with guided assignments, code reviews, and production-ready applications employers love.",
    ctaText: "Start Building",
    ctaLink: "/courses",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80",
    alt: "Developer coding on a laptop during an online course",
  },
  {
    id: "item3",
    badge: "1-on-1 Mentorship",
    title: "Get Stuck? Our Mentors Are Here to Help",
    description:
      "Access dedicated daily support classes, expert Q&A sessions, and personalized feedback whenever you need it.",
    ctaText: "Join Community",
    ctaLink: "/register",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1600&q=80",
    alt: "Mentorship and interactive online workshop session",
  },
  {
    id: "item4",
    badge: "Career Support",
    title: "From Classroom to Your Dream Tech Job",
    description:
      "Get ATS-friendly CV reviews, mock interviews, and direct referrals from our dedicated job placement team.",
    ctaText: "Get Started",
    ctaLink: "/register",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=80",
    alt: "Successful learners celebrating their career growth",
  },
];

const HeroSection = () => {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goToSlide = (index) => {
    const normalized = (index + slides.length) % slides.length;
    setActiveIndex(normalized);

    const container = carouselRef.current;
    if (container) {
      container.scrollTo({
        left: normalized * container.clientWidth,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % slides.length;
        const container = carouselRef.current;
        if (container) {
          container.scrollTo({
            left: next * container.clientWidth,
            behavior: "smooth",
          });
        }
        return next;
      });
    }, 3000);

    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <div
      className="mb-8"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        ref={carouselRef}
        className="carousel w-full rounded-xl overflow-x-auto scroll-smooth snap-x snap-mandatory shadow-xl"
      >
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              id={slide.id}
              className="carousel-item relative w-full shrink-0 snap-start h-[380px] sm:h-[460px] md:h-[520px] overflow-hidden"
            >
              {/* Background Image with Ken Burns Zoom */}
              <img
                alt={slide.alt}
                src={slide.image}
                className={`w-full h-full object-cover transition-transform duration-[3200ms] ease-out ${
                  isActive ? "scale-105" : "scale-100"
                }`}
              />

              {/* Left-to-Right Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/15" />

              {/* Left Side Animated Content */}
              <div className="absolute inset-0 flex items-center">
                <div
                  className={`max-w-xl px-6 sm:px-12 text-white space-y-4 transition-all duration-700 ease-out ${
                    isActive
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-4"
                  }`}
                >
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-primary/90 text-primary-content shadow-sm">
                    {slide.badge}
                  </span>

                  <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
                    {slide.title}
                  </h1>

                  <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
                    {slide.description}
                  </p>

                  <div className="pt-2">
                    <Link
                      to={slide.ctaLink}
                      className="btn btn-primary btn-sm sm:btn-md rounded-xl shadow-lg hover:scale-[1.02] transition-transform"
                    >
                      {slide.ctaText}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination Buttons */}
      <div className="flex w-full justify-center items-center gap-2 py-3">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => goToSlide(index)}
            className={`btn btn-xs rounded-xl transition-all ${
              index === activeIndex
                ? "btn-primary px-4 font-bold"
                : "btn-ghost border border-base-300"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default HeroSection;