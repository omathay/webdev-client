"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import * as client from "../../../../client";
import { useRole } from "../../../../../account/roles";
import type { Answers, Quiz } from "../../types";
import { newQuestion, questionPoints, scoreQuiz } from "../../quizUtils";
import QuestionView from "../../QuestionView";

export default function QuizPreview() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const { isFaculty } = useRole();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [answers, setAnswers] = useState<Answers>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let ignore = false;
    client.findQuizById(qid).then((found: Quiz) => {
      if (ignore) return;
      const questions = (found.questions ?? []).map((q) => ({ ...newQuestion(), ...q }));
      setQuiz({ ...found, questions });
    });
    return () => {
      ignore = true;
    };
  }, [qid]);

  if (!isFaculty) {
    return <p className="text-neutral-600">Only faculty can preview quizzes.</p>;
  }
  if (!quiz) return null;

  const questions = quiz.questions;

  return (
    <div id="wd-quiz-preview">
      <div className="flex items-center">
        <h2 className="text-xl font-semibold">{quiz.title}</h2>
        <Link
          id="wd-quiz-preview-edit"
          href={`/courses/${cid}/quizzes/${qid}/edit/questions`}
          className="ml-auto rounded border border-neutral-300 bg-neutral-100 px-3 py-1 text-neutral-900 no-underline"
        >
          Edit Quiz
        </Link>
      </div>
      <p className="my-3 rounded bg-red-50 p-2 text-red-700">
        This is a preview of the quiz. Your answers will not be saved.
      </p>

      {submitted && (
        <p id="wd-quiz-preview-score" className="mb-3 text-lg font-semibold">
          Score: {scoreQuiz(questions, answers)} / {questionPoints(questions)}
        </p>
      )}

      {questions.length === 0 && <p>This quiz has no questions yet.</p>}

      <div className="flex flex-col gap-4">
        {questions.map((q, i) => (
          <QuestionView
            key={q._id}
            question={q}
            number={i + 1}
            answer={answers[q._id] ?? ""}
            onAnswer={(answer) => setAnswers({ ...answers, [q._id]: answer })}
            submitted={submitted}
          />
        ))}
      </div>

      {!submitted && questions.length > 0 && (
        <div className="mt-4 flex justify-end">
          <button
            id="wd-quiz-preview-submit"
            onClick={() => setSubmitted(true)}
            className="rounded bg-red-600 px-3 py-1 text-white">
            Submit Quiz
          </button>
        </div>
      )}
    </div>
  );
}


