import type { Choice, QuizQuestion } from "../../../types";
import { newChoice } from "../../../quizUtils";

export default function MultipleChoiceEditor({
  question,
  onChange,
}: {
  question: QuizQuestion;
  onChange: (updates: Partial<QuizQuestion>) => void;
}) {
  const choices = question.choices;
  const setChoices = (next: Choice[]) => onChange({ choices: next });

  const updateText = (id: string, text: string) =>
    setChoices(choices.map((c) => (c._id === id ? { ...c, text } : c)));

  const markCorrect = (id: string) =>
    setChoices(choices.map((c) => ({ ...c, correct: c._id === id })));

  const removeChoice = (id: string) =>
    setChoices(choices.filter((c) => c._id !== id));

  return (
    <div className="flex flex-col gap-2">
      {choices.map((choice) => (
        <div key={choice._id} className="flex items-start gap-2">
          <input
            type="radio"
            name={`correct-${question._id}`}
            checked={choice.correct}
            onChange={() => markCorrect(choice._id)}
            className="mt-2"
          />
          <textarea
            rows={2}
            value={choice.text}
            onChange={(e) => updateText(choice._id, e.target.value)}
            className={`flex-1 rounded border px-2 py-1 ${
              choice.correct ? "border-green-600" : "border-neutral-300"
            }`}
          />
          <button onClick={() => removeChoice(choice._id)} className="text-red-600">
            Remove
          </button>
        </div>
      ))}
      <button
        onClick={() => setChoices([...choices, newChoice()])}
        className="self-end text-red-600"
      >
        + Add Another Answer
      </button>
    </div>
  );
  //return <p className="text-neutral-600">Multiple choice answers: Stubbed</p>;
}