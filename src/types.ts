/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum TestPartType {
  SHORT_ANSWER = 'SHORT_ANSWER',
  TRUE_FALSE = 'TRUE_FALSE',
  QUESTION_ANSWER = 'QUESTION_ANSWER',
}

export interface Question {
  id: number;
  text: string;
  correctAnswer: string;
  keywords?: string[]; // For local grading
  userAnswer?: string;
  isCorrect?: boolean;
}

export interface TestPart {
  id: number;
  title: string;
  type: TestPartType;
  transcript: string;
  translation: string;
  audioUrls?: string[];
  questions: Question[];
}

export interface TestResult {
  score: number;
  level: string;
  parts: TestPart[];
}

export const SCORING_RULES = [
  { min: 0, max: 11, level: 'TDN U3' },
  { min: 12, max: 15, level: 'TDN 3' },
  { min: 16, max: 20, level: 'TDN 4' },
  { min: 21, max: 25, level: 'TDN 5' },
];
