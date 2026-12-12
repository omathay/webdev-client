"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FaPencilAlt } from "react-icons/fa";
import * as client from "../../../client";
import { useRole } from "../../../../account/roles";
import type { Quiz, MyQuizAttempts } from "../types";
import {
  ASSIGNMENT_GROUPS,
  QUIZ_TYPES,
  SHOW_CORRECT_ANSWERS,
  availability,
  formatDate,
  labelFor,
  totalPoints,
  yesNo,
} from "../quizUtils";

export default function QuizDetails() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const { isFaculty } = useRole();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [mine, setMine] = useState<MyQuizAttempts | null>(null);

  useEffect(() => {
    let ignore = false;
    client.findQuizById(qid).then((found: Quiz) => {
      if (!ignore) setQuiz(found);
    });
    client
      .findMyAttemptsForQuiz(qid)
      .then((found: MyQuizAttempts) => {
        if (!ignore) setMine(found);
      })
      .catch(() => {});
    return () => {
      ignore = true;
    };
  }, [qid]);

  if (!quiz) return null;

  const base = `/courses/${cid}/quizzes/${quiz._id}`;
  const status = availability(quiz);
  const attempts = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
  const used = mine?.count ?? 0;
  const canTake = status === "Available" && used < attempts;

  const summary: [string, string][] = [
    ["Quiz Type", labelFor(QUIZ_TYPES, quiz.quizType)],
    ["Points", String(totalPoints(quiz))],
    ["Assignment Group", labelFor(ASSIGNMENT_GROUPS, quiz.assignmentGroup)],
    ["Shuffle Answers", yesNo(quiz.shuffleAnswers)],
    ["Time Limit", `${quiz.timeLimit} Minutes`],
    ["Multiple Attempts", yesNo(quiz.multipleAttempts)],
    ["How Many Attempts", String(attempts)],
    ["Show Correct Answers", labelFor(SHOW_CORRECT_ANSWERS, quiz.showCorrectAnswers)],
    ["Access Code", quiz.accessCode || "None"],
    ["One Question at a Time", yesNo(quiz.oneQuestionAtATime)],
    ["Webcam Required", yesNo(quiz.webcamRequired)],
    ["Lock Questions After Answering", yesNo(quiz.lockQuestionsAfterAnswering)],
  ];

  return (
    <div id="wd-quiz-details">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="m-0 text-2xl font-semibold">{quiz.title}</h2>
        {isFaculty && (
          <div className="flex gap-2">
            <Link
              href={`${base}/preview`}
              id="wd-quiz-preview"
              className="rounded bg-neutral-200 px-3 py-1.5 text-sm no-underline"
            >
              Preview
            </Link>
            <Link
              href={`${base}/edit`}
              id="wd-quiz-edit"
              className="inline-flex items-center gap-1 rounded bg-neutral-200 px-3 py-1.5 text-sm no-underline"
            >
              <FaPencilAlt /> Edit
            </Link>
          </div>
        )}
      </div>
      <hr className="mb-4" />

      {isFaculty ? (
        <dl id="wd-quiz-summary" className="mb-6 grid grid-cols-[max-content_1fr] gap-x-6 gap-y-2">
          {summary.map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="text-right font-semibold">{label}</dt>
              <dd className="m-0">{value}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <div id="wd-quiz-student-summary" className="mb-6">
          <p className="mb-1">
            <b>Due</b> {formatDate(quiz.dueDate) || "No due date"} &nbsp;
            <b>Points</b> {totalPoints(quiz)} &nbsp;
            <b>Questions</b> {quiz.questions?.length ?? 0} &nbsp;
            <b>Time Limit</b> {quiz.timeLimit} Minutes &nbsp;
            <b>Allowed Attempts</b> {attempts}
          </p>
          <p className="mb-3 text-neutral-600">{status}</p>
          {mine?.latest && (
            <p id="wd-quiz-last-attempt" className="mb-3">
              <b>Last Attempt</b> {formatDate(mine.latest.submittedAt)} &nbsp;
              <b>Score</b> {mine.latest.score} / {totalPoints(quiz)} &nbsp;
              <b>Attempts Used</b> {used} of {attempts} &nbsp;
              <Link href={`${base}/results`} className="text-red-600 underline">
                View Results
              </Link>
            </p>
          )}
          {canTake ? (
            <Link
              href={`${base}/take`}
              id="wd-quiz-start"
              className="inline-block rounded bg-red-600 px-4 py-2 text-white no-underline"
            >
            {used > 0 ? "Take the Quiz Again" : "Start the Quiz"}
            </Link>
          ) : (
            <button
              type="button"
              id="wd-quiz-start"
              disabled
              className="cursor-not-allowed rounded bg-neutral-300 px-4 py-2 text-neutral-600"
            >
            {used >= attempts ? "No Attempts Left" : "Start the Quiz"}
            </button>
          )}
        </div>
      )}

      <table id="wd-quiz-dates" className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-2">Due</th>
            <th className="p-2">For</th>
            <th className="p-2">Available from</th>
            <th className="p-2">Until</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-neutral-200">
            <td className="p-2">{formatDate(quiz.dueDate) || "-"}</td>
            <td className="p-2">Everyone</td>
            <td className="p-2">{formatDate(quiz.availableDate) || "-"}</td>
            <td className="p-2">{formatDate(quiz.untilDate) || "-"}</td>
          </tr>
        </tbody>
      </table>

      <Link href={`/courses/${cid}/quizzes`} className="mt-4 inline-block text-red-600 underline">
        Back to Quizzes
      </Link>
    </div>
  );
}