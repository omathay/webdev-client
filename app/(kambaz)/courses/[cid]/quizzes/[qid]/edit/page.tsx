"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";
import * as client from "../../../../client";
import type { Quiz } from "../../types";
import {
  ASSIGNMENT_GROUPS,
  QUIZ_TYPES,
  SHOW_CORRECT_ANSWERS,
  totalPoints,
} from "../../quizUtils";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

const INPUT = "rounded border border-neutral-300 px-2 py-1";
const LABEL = "pt-1 text-right font-semibold";

export default function QuizDetailsEditor() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const router = useRouter();
  const [quiz, setQuiz] = useState<Quiz | null>(null);

  useEffect(() => {
    let ignore = false;
    client.findQuizById(qid).then((found: Quiz) => {
      if (!ignore) setQuiz(found);
    });
    return () => {
      ignore = true;
    };
  }, [qid]);

  if (!quiz) return null;

  const set = <K extends keyof Quiz>(key: K, value: Quiz[K]) =>
    setQuiz({ ...quiz, [key]: value });

  const save = async (publish: boolean) => {
    await client.updateQuiz({
      ...quiz,
      points: totalPoints(quiz),
      published: publish ? true : quiz.published,
    });
    router.push(
      publish ? `/courses/${cid}/quizzes` : `/courses/${cid}/quizzes/${qid}`,
    );
  };

  return (
    <form id="wd-quiz-details-editor" onSubmit={(e) => e.preventDefault()}>
      <label htmlFor="wd-quiz-title" className="mb-1 block font-semibold">
        Title
      </label>
      <input
        id="wd-quiz-title"
        className={`${INPUT} mb-4 w-full`}
        value={quiz.title}
        onChange={(e) => set("title", e.target.value)}
      />

      <div className="mb-1 font-semibold">Description</div>
      <div id="wd-quiz-description" className="mb-6">
        <ReactQuill
          theme="snow"
          value={quiz.description}
          onChange={(value) => set("description", value)}
        />
      </div>

      <div className="mb-6 grid grid-cols-[max-content_1fr] items-start gap-x-6 gap-y-4">
        <label htmlFor="wd-quiz-type" className={LABEL}>Quiz Type</label>
        <select
          id="wd-quiz-type"
          className={`${INPUT} w-60`}
          value={quiz.quizType}
          onChange={(e) => set("quizType", e.target.value)}
        >
          {Object.entries(QUIZ_TYPES).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>

        <span className={LABEL}>Points</span>
        <span id="wd-quiz-points" className="pt-1">
          {totalPoints(quiz)}
          <span className="ms-2 text-sm text-neutral-500">(sum of question points)</span>
        </span>

        <label htmlFor="wd-quiz-group" className={LABEL}>Assignment Group</label>
        <select
          id="wd-quiz-group"
          className={`${INPUT} w-60`}
          value={quiz.assignmentGroup}
          onChange={(e) => set("assignmentGroup", e.target.value)}
        >
          {Object.entries(ASSIGNMENT_GROUPS).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>

        <span className={LABEL}>Options</span>
        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              id="wd-quiz-shuffle"
              checked={quiz.shuffleAnswers}
              onChange={(e) => set("shuffleAnswers", e.target.checked)}
            />
            Shuffle Answers
          </label>
          <label className="flex items-center gap-2">
            Time Limit
            <input
              type="number"
              id="wd-quiz-time-limit"
              min={1}
              className={`${INPUT} w-20`}
              value={quiz.timeLimit}
              onChange={(e) => set("timeLimit", Number(e.target.value))}
            />
            Minutes
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              id="wd-quiz-multiple-attempts"
              checked={quiz.multipleAttempts}
              onChange={(e) => set("multipleAttempts", e.target.checked)}
            />
            Allow Multiple Attempts
          </label>
          {quiz.multipleAttempts && (
            <label className="ms-6 flex items-center gap-2">
              How Many Attempts
              <input
                type="number"
                id="wd-quiz-how-many-attempts"
                min={1}
                className={`${INPUT} w-20`}
                value={quiz.howManyAttempts}
                onChange={(e) => set("howManyAttempts", Number(e.target.value))}
              />
            </label>
          )}
          <label className="flex items-center gap-2">
            Show Correct Answers
            <select
              id="wd-quiz-show-correct"
              className={INPUT}
              value={quiz.showCorrectAnswers}
              onChange={(e) => set("showCorrectAnswers", e.target.value)}
            >
              {Object.entries(SHOW_CORRECT_ANSWERS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2">
            Access Code
            <input
              id="wd-quiz-access-code"
              className={`${INPUT} w-40`}
              value={quiz.accessCode}
              onChange={(e) => set("accessCode", e.target.value)}
            />
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              id="wd-quiz-one-at-a-time"
              checked={quiz.oneQuestionAtATime}
              onChange={(e) => set("oneQuestionAtATime", e.target.checked)}
            />
            One Question at a Time
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              id="wd-quiz-webcam"
              checked={quiz.webcamRequired}
              onChange={(e) => set("webcamRequired", e.target.checked)}
            />
            Webcam Required
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              id="wd-quiz-lock-questions"
              checked={quiz.lockQuestionsAfterAnswering}
              onChange={(e) => set("lockQuestionsAfterAnswering", e.target.checked)}
            />
            Lock Questions After Answering
          </label>
        </div>

        <span className={LABEL}>Assign</span>
        <div className="flex flex-col gap-3 rounded border border-neutral-300 p-3">
          <label className="flex flex-col">
            <span className="font-semibold">Due</span>
            <input
              type="datetime-local"
              id="wd-quiz-due-date"
              className={`${INPUT} w-64`}
              value={quiz.dueDate}
              onChange={(e) => set("dueDate", e.target.value)}
            />
          </label>
          <div className="flex flex-wrap gap-4">
            <label className="flex flex-col">
              <span className="font-semibold">Available from</span>
              <input
                type="datetime-local"
                id="wd-quiz-available-date"
                className={`${INPUT} w-64`}
                value={quiz.availableDate}
                onChange={(e) => set("availableDate", e.target.value)}
              />
            </label>
            <label className="flex flex-col">
              <span className="font-semibold">Until</span>
              <input
                type="datetime-local"
                id="wd-quiz-until-date"
                className={`${INPUT} w-64`}
                value={quiz.untilDate}
                onChange={(e) => set("untilDate", e.target.value)}
              />
            </label>
          </div>
        </div>
      </div>

      <hr className="mb-3" />
      <div className="flex justify-end gap-2">
        <Link
          href={`/courses/${cid}/quizzes`}
          id="wd-quiz-cancel"
          className="rounded bg-neutral-200 px-3 py-1.5 text-sm no-underline"
        >
          Cancel
        </Link>
        <button
          type="button"
          id="wd-quiz-save"
          onClick={() => void save(false)}
          className="rounded bg-neutral-200 px-3 py-1.5 text-sm"
        >
          Save
        </button>
        <button
          type="button"
          id="wd-quiz-save-publish"
          onClick={() => void save(true)}
          className="rounded bg-red-600 px-3 py-1.5 text-sm text-white"
        >
          Save &amp; Publish
        </button>
      </div>
    </form>
  );
}