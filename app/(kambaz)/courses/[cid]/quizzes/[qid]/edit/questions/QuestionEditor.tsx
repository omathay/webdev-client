"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";
import type { QuestionType, QuizQuestion } from "../../../types";
import { QUESTION_TYPES } from "../../../quizUtils";
import MultipleChoiceEditor from "./MultipleChoiceEditor";
import TrueFalseEditor from "./TrueFalseEditor";
import FillInBlankEditor from "./FillInBlankEditor";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

const INPUT = "rounded border border-neutral-300 px-2 py-1";

export default function QuestionEditor({
  question,
  onCancel,
  onSave,
}: {
  question: QuizQuestion;
  onCancel: () => void;
  onSave: (question: QuizQuestion) => void;
}) {
  const [draft, setDraft] = useState<QuizQuestion>(question);
  const set = (updates: Partial<QuizQuestion>) =>
    setDraft((prev) => ({ ...prev, ...updates }));

  return (
    <div className="rounded border border-neutral-300">
      <div className="flex items-center gap-2 border-b border-neutral-300 bg-neutral-50 p-3">
        <input
          className={INPUT}
          value={draft.title}
          onChange={(e) => set({ title: e.target.value })}
        />
        <select
          className={INPUT}
          value={draft.type}
          onChange={(e) => set({ type: e.target.value as QuestionType })}
        >
          {Object.entries(QUESTION_TYPES).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <label className="ml-auto flex items-center gap-2">
          pts:
          <input
            type="number"
            min={0}
            className={`${INPUT} w-20`}
            value={draft.points}
            onChange={(e) => set({ points: Number(e.target.value) })}
          />
        </label>
      </div>
      <div className="p-3">
        <p className="mb-3 text-sm text-neutral-600">
          Enter your question text, then define all possible correct answers for the blank.
          <br />
          Students will see the question followed by a small text box to type their answer.
        </p>
        <h4 className="mb-1 font-semibold">Question:</h4>
        <ReactQuill
          theme="snow"
          value={draft.question}
          onChange={(value) => set({ question: value })}
        />
        <h4 className="mb-1 mt-4 font-semibold">Answers:</h4>
        {draft.type === "MULTIPLE_CHOICE" && <MultipleChoiceEditor question={draft} onChange={set} />}
        {draft.type === "TRUE_FALSE" && <TrueFalseEditor question={draft} onChange={set} />}
        {draft.type === "FILL_IN_BLANK" && <FillInBlankEditor question={draft} onChange={set} />}
        <div className="mt-4 flex gap-2">
          <button
            onClick={onCancel}
            className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1"
          >
            Cancel
          </button>
          <button
            onClick={() => onSave(draft)}
            className="rounded bg-red-600 px-3 py-1 text-white"
          >
            Update Question
          </button>
        </div>
      </div>
    </div>
  );
}