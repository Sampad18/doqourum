// ============================================================
// Recommendation Engine
// A recommendation engine for human connection
// ============================================================

import { User, Recommendation, Activity, Constraint } from './types';
import { ACTIVITY_POOL } from './actionPlan';

interface RecommendationContext {
  user: User;
  nearbyUsers: { count: number; avgScore: number };
  timeOfDay: 'morning' | 'afternoon' | 'evening';
  dayOfWeek: string;
}

/**
 * Generate personalized activity recommendations.
 * This is the core "recommendation engine for human connection."
 */
export function generateRecommendations(context: RecommendationContext): Recommendation[] {
  const { user, nearbyUsers, timeOfDay } = context;

  return ACTIVITY_POOL.map((activity) => {
    const { score, reasons } = scoreActivity(activity, user, nearbyUsers, timeOfDay);

    return {
      id: `rec_${activity.id}`,
      activity,
      matchScore: score,
      reasons,
      constraintFit: calculateConstraintFit(activity, user.constraints),
      socialFit: calculateSocialFit(activity, user.riskLevel, nearbyUsers),
    };
  })
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 5);
}

function scoreActivity(
  activity: Activity,
  user: User,
  nearbyUsers: { count: number; avgScore: number },
  timeOfDay: string
): { score: number; reasons: string[] } {
  let score = 50;
  const reasons: string[] = [];

  // Constraint matching (highest priority)
  const constraintScore = calculateConstraintFit(activity, user.constraints);
  score = score * 0.4 + constraintScore * 0.6;

  if (activity.cost === 'free' && user.constraints.includes('cost')) {
    reasons.push('✓ Free — fits your budget');
    score += 10;
  }
  if (activity.duration <= 45 && user.constraints.includes('time')) {
    reasons.push('✓ Under 45 minutes — works with your schedule');
    score += 10;
  }
  if (activity.maxParticipants <= 5 && user.constraints.includes('social_anxiety')) {
    reasons.push('✓ Small group — comfortable size');
    score += 10;
  }

  // Risk-level matching
  if (user.riskLevel === 'critical' || user.riskLevel === 'high') {
    // Enforce low-stakes defaults
    const lowStakesCategories = ['walk', 'coffee', 'food'];
    if (lowStakesCategories.includes(activity.category)) {
      score += 15;
      reasons.push('✓ Low-pressure activity');
    }

    // Max duration enforcement
    if (activity.duration > 90) {
      score -= 20;
    } else if (activity.duration <= 60) {
      score += 5;
      reasons.push('✓ Short duration — won\'t overwhelm');
    }

    // No awkward structured icebreakers
    if (activity.tags.includes('structured') && activity.category === 'social') {
      score -= 15;
    }
  }

  // Social proof
  if (activity.currentParticipants > 0) {
    score += 5;
    reasons.push(`✓ ${activity.currentParticipants} people already interested`);
  }

  // Nearby users effect
  if (nearbyUsers.count > 3) {
    score += 5;
    reasons.push(`✓ ${nearbyUsers.count} people nearby looking to connect`);
  }

  // Time-of-day fit
  if (timeOfDay === 'morning' && activity.category === 'walk') {
    score += 5;
    reasons.push('✓ Perfect for a morning activity');
  }
  if (timeOfDay === 'afternoon' && (activity.category === 'coffee' || activity.category === 'creative')) {
    score += 5;
  }
  if (timeOfDay === 'evening' && (activity.category === 'social' || activity.category === 'food')) {
    score += 5;
  }

  // Interest matching
  const interestOverlap = user.interests.filter((i) =>
    activity.tags.some((t) => t.toLowerCase().includes(i.toLowerCase()))
  );
  if (interestOverlap.length > 0) {
    score += interestOverlap.length * 5;
    reasons.push(`✓ Matches your interests: ${interestOverlap.join(', ')}`);
  }

  return {
    score: Math.min(99, Math.max(10, Math.round(score))),
    reasons: reasons.slice(0, 4),
  };
}

function calculateConstraintFit(activity: Activity, constraints: Constraint[]): number {
  if (constraints.length === 0) return 90;

  let fit = 90;

  for (const constraint of constraints) {
    switch (constraint) {
      case 'cost':
        if (activity.cost === 'free') fit += 5;
        else if (activity.cost === 'moderate') fit -= 25;
        break;
      case 'time':
        if (activity.duration <= 45) fit += 5;
        else if (activity.duration > 90) fit -= 20;
        break;
      case 'confidence':
      case 'social_anxiety':
        if (activity.maxParticipants <= 5) fit += 5;
        else if (activity.maxParticipants > 10) fit -= 20;
        break;
      case 'mobility':
        if (activity.accessibility.includes('wheelchair_accessible')) fit += 5;
        else fit -= 15;
        break;
    }
  }

  return Math.min(100, Math.max(0, fit));
}

function calculateSocialFit(
  activity: Activity,
  riskLevel: string,
  nearbyUsers: { count: number; avgScore: number }
): number {
  let fit = 70;

  // Higher loneliness = prefer smaller groups
  if (riskLevel === 'critical' && activity.maxParticipants <= 4) fit += 20;
  if (riskLevel === 'high' && activity.maxParticipants <= 6) fit += 15;
  if (riskLevel === 'moderate' && activity.maxParticipants <= 8) fit += 10;

  // Social proof
  if (activity.currentParticipants > 0 && activity.currentParticipants < activity.maxParticipants) {
    fit += 10;
  }

  // Nearby users boost
  if (nearbyUsers.count > 0) fit += 5;

  return Math.min(100, Math.max(0, fit));
}

/**
 * Get a human-readable explanation for why an activity was recommended.
 */
export function getRecommendationExplanation(rec: Recommendation): string {
  const parts: string[] = [];

  if (rec.constraintFit >= 80) parts.push('fits your situation well');
  if (rec.socialFit >= 80) parts.push('good social match');
  if (rec.matchScore >= 85) parts.push('highly recommended for you');
  if (rec.activity.currentParticipants > 0)
    parts.push(`${rec.activity.currentParticipants} others are interested`);

  return parts.join(' · ');
}
