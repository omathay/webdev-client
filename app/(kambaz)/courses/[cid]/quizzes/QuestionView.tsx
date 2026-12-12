import type { QuizQuestion } from "./types";
import { isCorrect } from "./quizUtils";

const OPTION = "flex items-center gap-2 border-t border-neutral-200 py-2";

export default function QuestionView({
  question,
  number,
  answer,
  onAnswer,
  submitted,
}: {
  question: QuizQuestion;
  number: number;
  answer: string;
  onAnswer: (answer: string) => void;
  submitted: boolean;
}) {
  const correct = isCorrect(question, answer);
  const border = !submitted
    ? "border-neutral-300"
    : correct
      ? "border-green-600"
      : "border-red-600";

  return (
    <div id={`wd-question-${question._id}`} className={`rounded border ${border}`}>
      <div className="flex items-center gap-2 border-b border-neutral-300 bg-neutral-50 p-3">
        <span className="font-semibold">Question {number}</span>
        {submitted && (
          <span className={correct ? "text-green-700" : "text-red-600"}>
            {correct ? "Correct" : "Incorrect"}
          </span>
        )}
        <span className="ml-auto">{question.points} pts</span>
      </div>
      <div className="p-3">
        <div className="mb-3" dangerouslySetInnerHTML={{ __html: question.question }} />

        {question.type === "MULTIPLE_CHOICE" &&
          question.choices.map((choice) => (
            <label key={choice._id} className={OPTION}>
              <input
                type="radio"
                name={`answer-${question._id}`}
                checked={answer === choice._id}
                disabled={submitted}
                onChange={() => onAnswer(choice._id)}
              />
              {choice.text}
            </label>
          ))}

        {question.type === "TRUE_FALSE" &&
          ["true", "false"].map((value) => (
            <label key={value} className={OPTION}>
              <input
                type="radio"
                name={`answer-${question._id}`}
                checked={answer === value}
                disabled={submitted}
                onChange={() => onAnswer(value)}
              />
              {value === "true" ? "True" : "False"}
            </label>
          ))}

        {question.type === "FILL_IN_BLANK" && (
          <input
            value={answer}
            disabled={submitted}
            onChange={(e) => onAnswer(e.target.value)}
            className="rounded border border-neutral-300 px-2 py-1"
          />
        )}
      </div>
    </div>
  );
}