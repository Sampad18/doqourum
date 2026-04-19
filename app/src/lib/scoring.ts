// ============================================================
// Social Connection Scoring Engine
// UCLA-3 inspired assessment with weighted multi-factor analysis
// ============================================================

import { AssessmentAnswer, RiskLevel, Constraint, LifeStage } from './types';

export interface AssessmentQuestion {
  id: string;
  text: string;
  category: 'social' | 'emotional' | 'behavioral' | 'environmental';
  weight: number;
  inverted?: boolean;
}

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'q1',
    text: 'How often do you feel isolated from others?',
    category: 'emotional',
    weight: 1.4,
  },
  {
    id: 'q2',
    text: 'How often do you feel you lack companionship?',
    category: 'social',
    weight: 1.3,
  },
  {
    id: 'q3',
    text: 'How often do you feel left out?',
    category: 'social',
    weight: 1.3,
  },
  {
    id: 'q4',
    text: 'How meaningful are your daily social interactions?',
    category: 'emotional',
    weight: 1.2,
    inverted: true,
  },
  {
    id: 'q5',
    text: 'How confident do you feel reaching out to new people?',
    category: 'behavioral',
    weight: 1.1,
    inverted: true,
  },
  {
    id: 'q6',
    text: 'How often do you attend social activities in your area?',
    category: 'behavioral',
    weight: 1.2,
    inverted: true,
  },
  {
    id: 'q7',
    text: 'How satisfied are you with your current social circle?',
    category: 'emotional',
    weight: 1.3,
    inverted: true,
  },
  {
    id: 'q8',
    text: 'How often do you feel nobody truly understands you?',
    category: 'emotional',
    weight: 1.4,
  },
  {
    id: 'q9',
    text: 'How easy is it to find activities that fit your schedule?',
    category: 'environmental',
    weight: 1.0,
    inverted: true,
  },
  {
    id: 'q10',
    text: 'How often do you avoid social situations due to anxiety?',
    category: 'behavioral',
    weight: 1.2,
  },
];

/**
 * Calculate loneliness score from assessment answers.
 * Returns a value between 0-100 where higher = more lonely.
 */
export function calculateLonelinessScore(answers: AssessmentAnswer[]): number {
  let weightedSum = 0;
  let totalWeight = 0;

  for (const answer of answers) {
    const question = ASSESSMENT_QUESTIONS.find((q) => q.id === answer.questionId);
    if (!question) continue;

    let value = answer.value; // 1-5
    if (question.inverted) {
      value = 6 - value; // Invert so higher = more lonely
    }

    weightedSum += value * question.weight;
    totalWeight += question.weight;
  }

  if (totalWeight === 0) return 50;

  // Normalize to 0-100
  const rawScore = (weightedSum / totalWeight - 1) / 4; // 0-1 range
  return Math.round(Math.min(100, Math.max(0, rawScore * 100)));
}

/**
 * Determine risk level from loneliness score.
 */
export function determineRiskLevel(score: number): RiskLevel {
  if (score >= 75) return 'critical';
  if (score >= 55) return 'high';
  if (score >= 35) return 'moderate';
  return 'low';
}

/**
 * Identify constraints based on assessment answers and life stage.
 */
export function identifyConstraints(
  answers: AssessmentAnswer[],
  lifeStage: LifeStage
): Constraint[] {
  const constraints: Constraint[] = [];

  // Analyze answers for constraint signals
  const q5 = answers.find((a) => a.questionId === 'q5');
  const q9 = answers.find((a) => a.questionId === 'q9');
  const q10 = answers.find((a) => a.questionId === 'q10');
  const q6 = answers.find((a) => a.questionId === 'q6');

  if (q5 && q5.value <= 2) constraints.push('confidence');
  if (q10 && q10.value >= 4) constraints.push('social_anxiety');
  if (q9 && q9.value <= 2) constraints.push('time');
  if (q6 && q6.value <= 2) constraints.push('transport');

  // Life stage-based constraints
  switch (lifeStage) {
    case 'student':
      constraints.push('cost');
      break;
    case 'new_parent':
      constraints.push('childcare', 'time');
      break;
    case 'between_jobs':
      constraints.push('cost', 'confidence');
      break;
    case 'recently_moved':
      constraints.push('confidence');
      break;
    case 'retired':
      constraints.push('mobility');
      break;
    case 'bereaved':
      constraints.push('confidence', 'social_anxiety');
      break;
  }

  // Remove duplicates
  return [...new Set(constraints)];
}

/**
 * Generate a contextual message based on score and risk level.
 */
export function getScoreMessage(score: number, riskLevel: RiskLevel): {
  headline: string;
  description: string;
  encouragement: string;
} {
  switch (riskLevel) {
    case 'low':
      return {
        headline: 'You\'re in a good place',
        description:
          'Your social connections are healthy. Let\'s keep building on this foundation.',
        encouragement:
          'You\'re well-positioned to help others and deepen existing connections.',
      };
    case 'moderate':
      return {
        headline: 'There\'s room to grow',
        description:
          'You\'re experiencing some social disconnection. Small steps can make a big difference.',
        encouragement:
          'People near you are looking for connection too — you\'re not alone in this.',
      };
    case 'high':
      return {
        headline: 'Let\'s work on this together',
        description:
          'You\'re feeling notably isolated. We\'ll help you find low-pressure ways to reconnect.',
        encouragement:
          'Many people in your area feel the same way. We\'ll match you with the right opportunities.',
      };
    case 'critical':
      return {
        headline: 'We\'re here for you',
        description:
          'You\'re experiencing significant isolation. Let\'s start with the smallest, easiest steps.',
        encouragement:
          'You\'ve taken the hardest step by being here. We\'ll guide you through the rest.',
      };
  }
}
