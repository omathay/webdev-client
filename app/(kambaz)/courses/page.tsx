"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import * as client from "./client";
import { useAccountContext } from "../account/AccountContext";
import { useRole } from "../account/roles";
import type { Course } from "../store/coursesStore";

export default function CourseCatalog() {
  const { currentUser } = useAccountContext();
  const { isStudent } = useRole();
  const [courses, setCourses] = useState<Course[]>([]);
  const [enrolledIds, setEnrolledIds] = useState<string[]>([]);

  const load = async () => {
    setCourses(await client.fetchAllCourses());
    if (currentUser) {
      const mine = ((await client.findMyCourses()) as Course[]).filter(Boolean);
      setEnrolledIds(mine.map((c) => c._id));
    }
  };

  useEffect(() => {
    void load();
  }, [currentUser]);

  const toggleEnrollment = async (courseId: string) => {
    if (!currentUser) return;
    if (enrolledIds.includes(courseId)) {
      await client.unenrollFromCourse(currentUser._id, courseId);
    } else {
      await client.enrollIntoCourse(currentUser._id, courseId);
    }
    await load();
  };

  return (
    <div id="wd-course-catalog">
      <h1 className="text-2xl font-semibold">All Courses</h1>
      <Link href="/dashboard" className="text-red-600 underline">
        Back to Dashboard
      </Link>
      <hr className="my-3" />
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {courses.map((course) => {
          const enrolled = enrolledIds.includes(course._id);
          return (
            <li
              key={course._id}
              className="wd-catalog-course flex items-center justify-between gap-4 rounded border border-neutral-300 p-3"
            >
              <div className="min-w-0">
                <div className="font-semibold">
                  {course.number} {course.name}
                </div>
                <div className="truncate text-sm text-neutral-600">
                  {course.description}
                </div>
              </div>
              {isStudent && (
                <button
                  type="button"
                  className={`wd-catalog-enroll shrink-0 rounded px-3 py-1.5 text-sm font-medium text-white ${
                    enrolled ? "bg-red-600" : "bg-green-600"
                  }`}
                  onClick={() => void toggleEnrollment(course._id)}
                >
                  {enrolled ? "Unenroll" : "Enroll"}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}