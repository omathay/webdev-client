"use client";

import { ReactNode, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaAlignJustify } from "react-icons/fa6";
import CourseNavigation from "./Navigation";
import Breadcrumb from "./Breadcrumb";
import { useCoursesStore } from "../../store/coursesStore";
import { useAccountContext } from "../../account/AccountContext";
import * as client from "../client";


export default function CoursesLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const { cid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const courses = useCoursesStore((state) => state.courses);
  const storeCourse = courses.find((c) => c._id === courseId);
  const [showCourseNav, setShowCourseNav] = useState(true);
  const { currentUser } = useAccountContext();
  const router = useRouter();
  const [myCourses, setMyCourses] = useState<{ _id: string; name: string }[] | null>(null);
  useEffect(() => {
    if (!currentUser) {
      setMyCourses(null);
      return;
    }
    const load = async () => {
      try {
        const mine = await client.findMyCourses();
        setMyCourses(mine.filter(Boolean));
      } catch {
        setMyCourses([]);
      }
    };
    load();
  }, [currentUser]);
  const loading = !!currentUser && myCourses === null;
  const allowed = !currentUser || (myCourses ?? []).some((c) => c._id === courseId);
  const course = storeCourse ?? myCourses?.find((c) => c._id === courseId);

  useEffect(() => {
    if (!loading && !allowed) router.replace("/dashboard");
  }, [loading, allowed, router]);

  if (loading || !allowed) return null;

  return (
    <div id="wd-courses">
      <h2 className="text-2xl font-semibold text-red-600">
        <FaAlignJustify
          className="me-4 mb-1 inline cursor-pointer text-xl"
          onClick={() => setShowCourseNav(!showCourseNav)}
          title="Toggle course navigation"
        />
        <Breadcrumb course={course} />
      </h2>
      <hr className="my-3" />
      <div className="flex gap-4">
        {showCourseNav ? (
          <div className="hidden w-[140px] shrink-0 md:block">
            <CourseNavigation cid={courseId} />
          </div>
        ) : null}
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}