"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import * as client from "../../../../client";
import type { Answers, MyQuizAttempts, Quiz } from "../../types";
import { allowedAttempts, newQuestion } from "../../quizUtils";
import QuestionView from "../../QuestionView";

export default function TakeQuiz() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const router = useRouter();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [mine, setMine] = useState<MyQuizAttempts | null>(null);
  const [answers, setAnswers] = useState<Answers>({});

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
  const allowed = allowedAttempts(quiz);

  if (mine.count >= allowed) {
    return (
      <div id="wd-quiz-take">
        <p className="mb-3">You have used all {allowed} of your attempts for this quiz.</p>
        <Link href={`${base}/results`} className="text-red-600 underline">
          View your last attempt
        </Link>
      </div>
    );
  }

  const submit = async () => {
    await client.submitQuizAttempt(qid, answers);
    router.push(`${base}/results`);
  };

  return (
    <div id="wd-quiz-take">
      <h2 className="text-xl font-semibold">{quiz.title}</h2>
      <p className="mb-3 text-neutral-600">
        Attempt {mine.count + 1} of {allowed}
      </p>
      <div className="flex flex-col gap-4">
        {quiz.questions.map((q, i) => (
          <QuestionView
            key={q._id}
            question={q}
            number={i + 1}
            answer={answers[q._id] ?? ""}
            onAnswer={(answer) => setAnswers({ ...answers, [q._id]: answer })}
            submitted={false}
          />
        ))}
      </div>
      <div className="mt-4 flex justify-end gap-2">
        <Link
          href={base}
          className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1 text-neutral-900 no-underline"
        >
          Cancel
        </Link>
        <button
          id="wd-quiz-submit"
          onClick={submit}
          className="rounded bg-red-600 px-3 py-1 text-white"
        >
          Submit Quiz
        </button>
      </div>
    </div>
  );
}