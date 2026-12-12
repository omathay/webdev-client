export type QuestionType = "MULTIPLE_CHOICE" | "TRUE_FALSE" | "FILL_IN_BLANK";

export type Choice = {
  _id: string;
  text: string;
  correct: boolean;
};

export type QuizQuestion = {
  _id: string;
  type: QuestionType;
  title: string;
  points: number;
  question: string;
  choices: Choice[];
  correctAnswer: boolean;
  answers: string[];
};

export type Answers = Record<string, string>;

export type Quiz = {
  _id: string;
  course: string;
  title: string;
  description: string;
  published: boolean;
  quizType: string;
  points: number;
  assignmentGroup: string;
  shuffleAnswers: boolean;
  timeLimit: number;
  multipleAttempts: boolean;
  howManyAttempts: number;
  showCorrectAnswers: string;
  accessCode: string;
  oneQuestionAtATime: boolean;
  webcamRequired: boolean;
  lockQuestionsAfterAnswering: boolean;
  questions: QuizQuestion[];
  dueDate: string;
  availableDate: string;
  untilDate: string;
};

export type QuizAttempt = {
  _id: string;
  quiz: string;
  user: string;
  score: number;
  answers: Answers;
  submittedAt: string;
};

export type MyQuizAttempts = {
  count: number;
  latest: QuizAttempt | null;
};