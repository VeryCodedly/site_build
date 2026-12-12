"use client";

import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLongArrowRight, faCheckCircle } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Lessons } from "@/types/post";
import ConfettiCelebration from "../components/ConfettiCelebration";

type Course = {
  id: number;
  slug: string;
  title: string;
  description: string;
  language?: string;
  image?: string;
  alt?: string;
  lessons?: Lessons[];
};

const PROGRESS_KEY = (slug: string) => `course_progress_${slug}`;
const CONFETTI_SHOWN = (slug: string) => `confetti_shown_${slug}`;

interface CourseListClientProps {
  courses: Course[];
}

export default function CourseListClient({ courses }: CourseListClientProps) {
  const [progressMap, setProgressMap] = useState<Record<string, number>>({});
  const [confettiCourse, setConfettiCourse] = useState<string | null>(null);
  const [visibleCourses, setVisibleCourses] = useState(3);   // added
  const hasMounted = useRef(false);

  const loadMore = () => {
    setVisibleCourses((prev) => Math.min(prev + 3, courses.length));
  };
  
  const shownCourses = courses.slice(0, visibleCourses);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const map: Record<string, number> = {};
    let celebrateSlug: string | null = null;

    courses.forEach((course) => {
      const saved = localStorage.getItem(PROGRESS_KEY(course.slug));
      const total = course.lessons?.length || 1;

      if (saved) {
        const completed = JSON.parse(saved).length;
        const percent = Math.round((completed / total) * 100);
        map[course.slug] = percent;

        if (percent === 100 && !localStorage.getItem(CONFETTI_SHOWN(course.slug))) {
          celebrateSlug = course.slug;
        }
      } else {
        map[course.slug] = 0;
      }
    });

    setProgressMap(map);

    if (celebrateSlug && !hasMounted.current) {
      localStorage.setItem(CONFETTI_SHOWN(celebrateSlug), "true");
      setConfettiCourse(celebrateSlug);
    }

    hasMounted.current = true;
  }, [courses]);

  return (
    <section>
      <ConfettiCelebration trigger={!!confettiCourse} onDone={() => setConfettiCourse(null)} />

      {shownCourses.map((course) => {
        const progress = progressMap[course.slug] ?? 0;
        const isComplete = progress === 100;

        return (
          <div
            key={course.slug}
            className="flex flex-row px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl shadow bg-zinc-900/40 border-2 border-zinc-900 group hover:-translate-y-[5px] hover:shadow-[0_20px_50px_rgba(0,0,0,0.7)] active:-translate-y-[5px] active:shadow-[0_20px_50px_rgba(0,0,0,0.7)] transition transform duration-300 gap-4 sm:gap-5 mb-2"
          >
            <div className="flex-1 flex flex-col justify-between">
              <p className="text-xs font-semibold tracking-tighter text-pink-400 uppercase my-1">
                {course.language ?? "Programming Language"}
              </p>

              <Link href={`/learn/${course.slug}`} aria-label={`Link for ${course.title}`}>
                <h2 className="text-base sm:text-lg justify-between font-semibold text-gray-100 group-hover:text-lime-400 group-active:text-lime-400 transition leading-tighter flex items-center gap-1">
                  <span className="line-clamp-2 sm:line-clamp-none tracking-tight">{course.title}</span>
                  {isComplete && <FontAwesomeIcon icon={faCheckCircle} className="text-lime-400" />}
                </h2>

                <p className="text-xs lg:text-sm text-gray-300 line-clamp-3 sm:line-clamp-4 my-1.5 leading-relaxed">
                  {course.description || "No description available yet."}
                </p>

                {progress > 0 && (
                  <div className="mt-2">
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>Progress</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="w-full bg-zinc-800 rounded-full h-2 overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-lime-400 to-lime-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between text-sm mt-2">
                  <span className="text-lime-400 font-semibold group-hover:text-white group-active:text-white flex items-center gap-2">
                    {progress > 0 ? "Continue" : "Start Now"}
                    <FontAwesomeIcon
                      className="items-center group-active:translate-x-1 transition-transform"
                      icon={faLongArrowRight}
                      size="sm"
                    />
                  </span>
                  {isComplete && <span className="text-xs text-lime-300 font-medium">Completed!</span>}
                </div>
              </Link>
            </div>

            <div className="flex-shrink-0 items-center justify-center my-auto">
              <div className="relative w-[80px] h-[110px] sm:h-[120px] sm:w-[120px] mx-auto aspect-[5/6] sm:aspect-square overflow-hidden">
                <Image
                  fill
                  className="rounded-lg object-cover object-center group-hover:brightness-110 transition duration-300"
                  src={course?.image ?? "/Course-Image.png"}
                  alt={course?.alt ?? "Course image"}
                  sizes="(max-width: 640px) 100vw, 120px"
                  priority
                />
              </div>
            </div>
          </div>
        );
      })}

      {courses && visibleCourses < courses.length && (
        <div className="flex justify-center mt-12">
          <button
            onClick={loadMore}
            className="hover:font-bold border-3 border-gray-500/100 px-7 py-1 rounded-full text-white hover:bg-white active:bg-white hover:text-black
                        active:text-black shadow-[0_4px_0_0_#78ff02] hover:shadow-[0_2px_0_0_#00ff00] active:shadow-[0_2px_0_0_#00ff00] active:translate-y-1.5 hover:translate-y-0.5 transition-all duration-200"
          >
            <span className="hidden md:inline">Show </span>More
          </button>
        </div>
      )}
    </section>
  );
}