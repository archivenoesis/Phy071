import { QuizQuestion } from '../types/optics';
import { UNIT1_QUIZZES } from './quizzesUnit1';
import { UNIT2_QUIZZES } from './quizzesUnit2';

export const QUIZ_BANK: QuizQuestion[] = [...UNIT1_QUIZZES, ...UNIT2_QUIZZES];
