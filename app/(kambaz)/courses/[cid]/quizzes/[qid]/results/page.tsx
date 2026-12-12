"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import * as client from "../../../../client";
import type { MyQuizAttempts, Quiz } from "../../types";
import {
  allowedAttempts,
  availability,
  formatDate,
  newQuestion,
  questionPoints,
} from "../../quizUtils";
import QuestionView from "../../QuestionView";

export default function QuizResults() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [mine, setMine] = useState<MyQuizAttempts | null>(null);

  useEffect(() => {
    let ignore = false;
    Promise.all([client.findQuizById(qid), client.findMyAttemptsForQuiz(qid)]).then(
      ([found, attempts]: [Quiz, MyQuizAttempts]) => {
        if (ignore) return;
        const questions = (found.questions ?? []).map((q) => ({ ...newQuestion(), ...q }));
        setQuiz({ ...found, questions });
        setMine(attempts);
      },
    );
    return () => {
      ignore = true;
    };
  }, [qid]);

  if (!quiz || !mine) return null;

  const base = `/courses/${cid}/quizzes/${qid}`;
  const latest = mine.latest;

  if (!latest) {
    return (
      <div id="wd-quiz-results">
        <p className="mb-3">You haven&apos;t taken this quiz yet.</p>
        <Link href={base} className="text-red-600 underline">
          Back to Quiz Details
        </Link>
      </div>
    );
  }

  const allowed = allowedAttempts(quiz);
  const canRetake = mine.count < allowed && availability(quiz) === "Available";

  return (
    <div id="wd-quiz-results">
      <h2 className="text-xl font-semibold">{quiz.title}: Results</h2>
      <p className="mb-1 text-neutral-600">Submitted {formatDate(latest.submittedAt)}</p>
      <p className="mb-1 text-neutral-600">
        Attempts used {mine.count} of {allowed}
      </p>
      <p id="wd-quiz-results-score" className="mb-4 text-lg font-semibold">
        Score: {latest.score} / {questionPoints(quiz.questions)}
      </p>
      <div className="flex flex-col gap-4">
        {quiz.questions.map((q, i) => (
          <QuestionView
            key={q._id}
            question={q}
            number={i + 1}
            answer={latest.answers[q._id] ?? ""}
            onAnswer={() => {}}
            submitted
          />
        ))}
      </div>
      <div className="mt-4 flex justify-end gap-2">
        <Link
          href={base}
          className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1 text-neutral-900 no-underline"
        >
          Back to Quiz Details
        </Link>
        {canRetake && (
          <Link
            id="wd-quiz-retake"
            href={`${base}/take`}
            className="rounded bg-red-600 px-3 py-1 text-white no-underline"
          >
            Take Again
          </Link>
        )}
      </div>
    </div>
  );
}