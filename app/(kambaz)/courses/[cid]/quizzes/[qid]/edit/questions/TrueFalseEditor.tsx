import type { QuizQuestion } from "../../../types";

export default function TrueFalseEditor({
  question,
  onChange,
}: {
  question: QuizQuestion;
  onChange: (updates: Partial<QuizQuestion>) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      {[true, false].map((value) => (
        <label key={String(value)} className="flex items-center gap-2">
          <input
            type="radio"
            name={`tf-${question._id}`}
            checked={question.correctAnswer === value}
            onChange={() => onChange({ correctAnswer: value })}
          />
          {value ? "True" : "False"}
        </label>
      ))}
    </div>
  );
  //return <p className="text-neutral-600">True/False answers: Stubbed</p>;
}