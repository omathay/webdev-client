import type { Quiz, QuestionType, QuizQuestion, Choice, Answers } from "./types";

export type SortKey = "name" | "dueDate" | "availableDate";

export const formatDate = (value: string) => {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  const date = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const time = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  return `${date} at ${time}`;
};

export const availability = (quiz: Quiz) => {
  const now = new Date();
  if (quiz.untilDate && now > new Date(quiz.untilDate)) return "Closed";
  if (quiz.availableDate && now < new Date(quiz.availableDate)) {
    return `Not available until ${formatDate(quiz.availableDate)}`;
  }
  return "Available";
};

const timeOf = (value: string) => (value ? new Date(value).getTime() : null);

export const sortQuizzes = (quizzes: Quiz[], key: SortKey) =>
  [...quizzes].sort((a, b) => {
    if (key === "name") return a.title.localeCompare(b.title);
    const at = timeOf(a[key]);
    const bt = timeOf(b[key]);
    if (at === bt) return 0;
    if (at === null) return 1;
    if (bt === null) return -1;
    return at - bt;
  }
);

export const QUIZ_TYPES: Record<string, string> = {
  GRADED_QUIZ: "Graded Quiz",
  PRACTICE_QUIZ: "Practice Quiz",
  GRADED_SURVEY: "Graded Survey",
  UNGRADED_SURVEY: "Ungraded Survey",
};

export const ASSIGNMENT_GROUPS: Record<string, string> = {
  QUIZZES: "Quizzes",
  EXAMS: "Exams",
  ASSIGNMENTS: "Assignments",
  PROJECT: "Project",
};

export const SHOW_CORRECT_ANSWERS: Record<string, string> = {
  "": "Never",
  IMMEDIATELY: "Immediately",
  AFTER_DUE_DATE: "After due date",
};

export const labelFor = (options: Record<string, string>, value: string) =>
  options[value] ?? value;

export const yesNo = (value: boolean) => (value ? "Yes" : "No");

export const totalPoints = (quiz: Quiz) =>
  (quiz.questions ?? []).reduce((sum, q) => sum + (Number(q.points) || 0), 0);

export const questionPoints = (questions: QuizQuestion[]) =>
  questions.reduce((sum, q) => sum + (Number(q.points) || 0), 0);

export const QUESTION_TYPES: Record<QuestionType, string> = {
  MULTIPLE_CHOICE: "Multiple Choice",
  TRUE_FALSE: "True/False",
  FILL_IN_BLANK: "Fill in the Blank",
};

export const newChoice = (correct = false): Choice => ({
  _id: crypto.randomUUID(),
  text: "",
  correct,
});

export const newQuestion = (): QuizQuestion => ({
  _id: crypto.randomUUID(),
  type: "MULTIPLE_CHOICE",
  title: "New Question",
  points: 1,
  question: "",
  choices: [newChoice(true), newChoice()],
  correctAnswer: true,
  answers: [""],
});

const clean = (text: string) => text.trim().toLowerCase();

export const isCorrect = (question: QuizQuestion, answer: string | undefined) => {
  if (!answer) return false;
  if (question.type === "MULTIPLE_CHOICE") {
    return question.choices.some((c) => c._id === answer && c.correct);
  }
  if (question.type === "TRUE_FALSE") {
    return String(question.correctAnswer) === answer;
  }
  return question.answers.some((a) => a.trim() !== "" && clean(a) === clean(answer));
};

export const scoreQuiz = (questions: QuizQuestion[], answers: Answers) =>
  questions.reduce(
    (sum, q) => (isCorrect(q, answers[q._id]) ? sum + (Number(q.points) || 0) : sum),
    0,
  );

export const allowedAttempts = (quiz: Quiz) =>
  quiz.multipleAttempts ? quiz.howManyAttempts : 1;