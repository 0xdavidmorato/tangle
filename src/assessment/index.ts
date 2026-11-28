// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.

export {
  calculateScore,
  formatScore,
  PASSING_SCORE,
  scoreQuiz,
  shuffleQuizOptions,
  validateQuiz,
} from "./Quiz";
export type {
  NodeQuiz,
  QuestionResult,
  QuizAnswer,
  QuizOption,
  QuizQuestion,
  QuizResult,
} from "./Quiz";
export { AssessmentSession } from "./AssessmentSession";
export type {
  AssessmentProgressSummary,
  AssessmentSessionSnapshot,
  NodeAssessmentProgress,
} from "./AssessmentSession";
export { getQuizForNode, tangleQuizzes } from "./tangleQuizzes";
