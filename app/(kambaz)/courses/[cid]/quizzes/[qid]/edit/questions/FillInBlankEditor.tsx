import type { QuizQuestion } from "../../../types";

export default function FillInBlankEditor({
  question,
  onChange,
}: {
  question: QuizQuestion;
  onChange: (updates: Partial<QuizQuestion>) => void;
}) {
  const answers = question.answers;
  const setAnswers = (next: string[]) => onChange({ answers: next });

  return (
    <div className="flex flex-col gap-2">
      {answers.map((answer, i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="w-36 text-sm text-neutral-600">Possible Answer:</span>
          <input
            value={answer}
            onChange={(e) =>
              setAnswers(answers.map((a, j) => (j === i ? e.target.value : a)))
            }
            className="flex-1 rounded border border-neutral-300 px-2 py-1"
          />
          <button
            onClick={() => setAnswers(answers.filter((_, j) => j !== i))}
            className="text-red-600"
          >
            Remove
          </button>
        </div>
      ))}
      <button
        onClick={() => setAnswers([...answers, ""])}
        className="self-end text-red-600"
      >
        + Add Another Answer
      </button>
    </div>
  );
  //return <p className="text-neutral-600">Fill in the blank answers: Stubbed</p>;
}