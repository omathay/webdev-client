"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { FaCheckCircle, FaPlus } from "react-icons/fa";
import { IoRocketOutline } from "react-icons/io5";
import { MdDoNotDisturbAlt } from "react-icons/md";
import * as client from "../../client";
import { useRole } from "../../../account/roles";
import QuizContextMenu from "./QuizContextMenu";
import type { Quiz, QuizAttempt } from "./types";
import { availability, formatDate, sortQuizzes, totalPoints, type SortKey } from "./quizUtils";

const fetchQuizList = async (courseId: string, withAttempts: boolean) => {
  const quizzes = (await client.findQuizzesForCourse(courseId)) as Quiz[];
  const attempts = withAttempts
    ? ((await client.findMyLatestAttempts(courseId)) as QuizAttempt[])
    : [];
  return { quizzes, attempts };
};

export default function Quizzes() {
  const { cid } = useParams<{ cid: string }>();
  const router = useRouter();
  const { isFaculty, isStudent } = useRole();
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [sortKey, setSortKey] = useState<SortKey | null>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;
    fetchQuizList(cid, isStudent).then(({ quizzes, attempts }) => {
      if (ignore) return;
      setQuizzes(quizzes);
      setScores(Object.fromEntries(attempts.map((a) => [a.quiz, a.score])));
    });
    return () => {
      ignore = true;
    };
  }, [cid, isStudent]);

  const createQuiz = async () => {
    const quiz = (await client.createQuizForCourse(cid, { title: "Unnamed Quiz" })) as Quiz;
    router.push(`/courses/${cid}/quizzes/${quiz._id}`);
  };

  const togglePublish = async (quiz: Quiz) => {
    const saved = (await client.updateQuiz({ ...quiz, published: !quiz.published })) as Quiz;
    setQuizzes(quizzes.map((q) => (q._id === saved._id ? saved : q)));
  };

  const deleteQuiz = async (quiz: Quiz) => {
    if (!window.confirm(`Are you sure you want to remove "${quiz.title}"?`)) return;
    await client.deleteQuiz(quiz._id);
    setQuizzes(quizzes.filter((q) => q._id !== quiz._id));
  };

  const closeMenuAnd = (action: () => void) => () => {
    setOpenMenu(null);
    action();
  };

  const shown = sortKey ? sortQuizzes(quizzes, sortKey) : quizzes;

  return (
    <div id="wd-quizzes">
      <div className="mb-4 flex items-center justify-end">
        {isFaculty && (
          <button
            id="wd-add-quiz"
            type="button"
            onClick={() => void createQuiz()}
            className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
          >
            <FaPlus /> Quiz
          </button>
        )}
      </div>
      <h3
        id="wd-quizzes-title"
        className="mb-3 rounded bg-neutral-200 p-3 text-lg font-semibold"
      >
        Assigned Quizzes
      </h3>
      {quizzes.length === 0 ? (
        <p id="wd-quizzes-empty" className="text-neutral-600">
          {isFaculty
            ? "There are no quizzes yet. Click the + Quiz button to add one."
            : "There are no quizzes available yet."}
        </p>
      ) : (
        <ul id="wd-quiz-list" className="m-0 list-none p-0">
          {shown.map((quiz) => (
            <li
              key={quiz._id}
              className="wd-quiz-list-item mb-3 flex gap-3 border border-neutral-300 border-l-[3px] border-l-green-600 bg-white p-3"
            >
              <IoRocketOutline className="mt-1 shrink-0 text-xl text-green-700" />
              <div className="grow">
                <Link
                  href={`/courses/${cid}/quizzes/${quiz._id}`}
                  className="wd-quiz-link font-semibold text-neutral-900 no-underline"
                >
                  {quiz.title}
                </Link>
                <div className="wd-quiz-details mt-1 text-sm text-neutral-600">
                  <b>{availability(quiz)}</b>
                  {quiz.dueDate && (
                    <>
                      {" | "}
                      <b>Due</b> {formatDate(quiz.dueDate)}
                    </>
                  )}
                  {" | "}
                  {totalPoints(quiz)} pts
                  {" | "}
                  {quiz.questions?.length ?? 0} Questions
                  {isStudent && scores[quiz._id] !== undefined && (
                    <>
                      {" | "}
                      <b>Score</b> {scores[quiz._id]} / {totalPoints(quiz)}
                    </>
                  )}
                </div>
              </div>
              {isFaculty && (
                <div className="flex shrink-0 items-start gap-3">
                  <button
                    type="button"
                    className="wd-quiz-publish"
                    onClick={() => void togglePublish(quiz)}
                    title={quiz.published ? "Published (click to unpublish)" : "Unpublished (click to publish)"}
                  >
                    {quiz.published ? (
                      <FaCheckCircle className="text-xl text-green-600" />
                    ) : (
                      <MdDoNotDisturbAlt className="text-xl text-neutral-500" />
                    )}
                  </button>
                  <QuizContextMenu
                    open={openMenu === quiz._id}
                    published={quiz.published}
                    onToggle={() => setOpenMenu(openMenu === quiz._id ? null : quiz._id)}
                    onEdit={closeMenuAnd(() => router.push(`/courses/${cid}/quizzes/${quiz._id}`))}
                    onDelete={closeMenuAnd(() => void deleteQuiz(quiz))}
                    onPublish={closeMenuAnd(() => void togglePublish(quiz))}
                    onSort={(key) => {
                      setOpenMenu(null);
                      setSortKey(key);
                    }}
                  />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}