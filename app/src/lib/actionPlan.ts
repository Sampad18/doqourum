// ============================================================
// Tailored Action Plan Engine
// Generates progressive, constraint-aware action plans
// ============================================================

import {
  User,
  WeeklyPlan,
  ActionItem,
  Activity,
  ActivityCategory,
  Constraint,
  SupportActivation,
  ResilienceSupport,
} from './types';

// Sample activity pool (in production, this would come from a database)
const ACTIVITY_POOL: Activity[] = [
  {
    id: 'a1',
    title: 'Morning Walk in the Park',
    description: 'A gentle 30-minute walk through the local park. No pressure, just fresh air and friendly faces.',
    category: 'walk',
    location: { lat: 51.5074, lng: -0.1278, name: 'Hyde Park' },
    dateTime: new Date().toISOString(),
    duration: 30,
    maxParticipants: 8,
    currentParticipants: 3,
    cost: 'free',
    accessibility: ['wheelchair_accessible', 'nearby_transit'],
    tags: ['outdoor', 'relaxed', 'beginner_friendly'],
  },
  {
    id: 'a2',
    title: 'Coffee & Chat',
    description: 'Small group coffee morning at a cozy café. Just show up, grab a drink, and see where the conversation goes.',
    category: 'coffee',
    location: { lat: 51.5098, lng: -0.1185, name: 'The Cosy Cup, Bloomsbury' },
    dateTime: new Date().toISOString(),
    duration: 45,
    maxParticipants: 5,
    currentParticipants: 2,
    cost: 'low',
    accessibility: ['nearby_transit'],
    tags: ['indoor', 'casual', 'small_group'],
  },
  {
    id: 'a3',
    title: 'Lunchtime Sketch Club',
    description: 'Drop-in drawing session. No art skills needed — it\'s about the shared experience, not the masterpiece.',
    category: 'creative',
    location: { lat: 51.5014, lng: -0.1418, name: 'Southbank Centre' },
    dateTime: new Date().toISOString(),
    duration: 60,
    maxParticipants: 10,
    currentParticipants: 4,
    cost: 'free',
    accessibility: ['wheelchair_accessible', 'nearby_transit'],
    tags: ['creative', 'relaxed', 'drop_in'],
  },
  {
    id: 'a4',
    title: 'Community Garden Session',
    description: 'Help tend a local community garden. Great for meeting people while doing something meaningful.',
    category: 'volunteering',
    location: { lat: 51.5155, lng: -0.1205, name: 'Skip Garden, King\'s Cross' },
    dateTime: new Date().toISOString(),
    duration: 60,
    maxParticipants: 8,
    currentParticipants: 5,
    cost: 'free',
    accessibility: ['outdoor_space'],
    tags: ['outdoor', 'meaningful', 'hands_on'],
  },
  {
    id: 'a5',
    title: 'Board Game Evening',
    description: 'Casual board games in a welcoming pub setting. Games are simple, company is warm.',
    category: 'social',
    location: { lat: 51.5107, lng: -0.1305, name: 'The Dice Cup, Covent Garden' },
    dateTime: new Date().toISOString(),
    duration: 90,
    maxParticipants: 12,
    currentParticipants: 7,
    cost: 'low',
    accessibility: ['nearby_transit'],
    tags: ['indoor', 'structured', 'fun'],
  },
  {
    id: 'a6',
    title: 'Gentle Yoga & Tea',
    description: 'Beginner-friendly yoga followed by herbal tea and informal chat. Mats provided.',
    category: 'wellness',
    location: { lat: 51.5033, lng: -0.1195, name: 'Waterloo Wellness Centre' },
    dateTime: new Date().toISOString(),
    duration: 60,
    maxParticipants: 6,
    currentParticipants: 3,
    cost: 'low',
    accessibility: ['wheelchair_accessible'],
    tags: ['wellness', 'relaxed', 'small_group'],
  },
  {
    id: 'a7',
    title: 'Book Club Taster',
    description: 'No need to have read the book — come discuss a short story we\'ll read together.',
    category: 'learning',
    location: { lat: 51.5085, lng: -0.1255, name: 'British Library Café' },
    dateTime: new Date().toISOString(),
    duration: 45,
    maxParticipants: 8,
    currentParticipants: 4,
    cost: 'free',
    accessibility: ['wheelchair_accessible', 'nearby_transit'],
    tags: ['intellectual', 'structured', 'drop_in'],
  },
  {
    id: 'a8',
    title: 'Weekend Food Market Walk',
    description: 'Stroll through the local food market together. Sample treats and chat at your own pace.',
    category: 'food',
    location: { lat: 51.5055, lng: -0.0905, name: 'Borough Market' },
    dateTime: new Date().toISOString(),
    duration: 60,
    maxParticipants: 6,
    currentParticipants: 2,
    cost: 'low',
    accessibility: ['outdoor_space', 'nearby_transit'],
    tags: ['food', 'casual', 'walking'],
  },
];

function getConstraintFit(activity: Activity, constraints: Constraint[]): number {
  let fit = 100;

  for (const constraint of constraints) {
    switch (constraint) {
      case 'cost':
        if (activity.cost === 'moderate') fit -= 30;
        if (activity.cost === 'low') fit -= 10;
        break;
      case 'time':
        if (activity.duration > 60) fit -= 25;
        if (activity.duration > 90) fit -= 20;
        break;
      case 'confidence':
        if (activity.maxParticipants > 8) fit -= 20;
        break;
      case 'social_anxiety':
        if (activity.maxParticipants > 6) fit -= 25;
        if (activity.category === 'social') fit -= 10;
        break;
      case 'mobility':
        if (!activity.accessibility.includes('wheelchair_accessible')) fit -= 30;
        break;
      case 'childcare':
        if (activity.duration > 60) fit -= 20;
        break;
    }
  }

  return Math.max(0, fit);
}

function getSocialFit(activity: Activity, riskLevel: string): number {
  let fit = 80;

  // High loneliness = prefer smaller, structured activities
  if (riskLevel === 'critical' || riskLevel === 'high') {
    if (activity.maxParticipants <= 5) fit += 20;
    if (activity.category === 'walk' || activity.category === 'coffee') fit += 15;
    if (activity.duration <= 45) fit += 10;
    // Avoid structured icebreakers
    if (activity.tags.includes('structured')) fit -= 10;
  }

  if (riskLevel === 'moderate') {
    if (activity.maxParticipants <= 8) fit += 10;
  }

  return Math.min(100, fit);
}

function selectBestActivities(
  user: User,
  count: number
): { activity: Activity; matchScore: number; reasons: string[] }[] {
  const scored = ACTIVITY_POOL.map((activity) => {
    const constraintFit = getConstraintFit(activity, user.constraints);
    const socialFit = getSocialFit(activity, user.riskLevel);
    const matchScore = Math.round(constraintFit * 0.4 + socialFit * 0.6);

    const reasons: string[] = [];
    if (activity.cost === 'free') reasons.push('Free to attend');
    if (activity.duration <= 45) reasons.push('Short and manageable');
    if (activity.maxParticipants <= 5) reasons.push('Small, intimate group');
    if (activity.accessibility.includes('wheelchair_accessible'))
      reasons.push('Fully accessible');
    if (activity.tags.includes('beginner_friendly'))
      reasons.push('No experience needed');
    if (activity.tags.includes('drop_in'))
      reasons.push('No commitment pressure');

    return { activity, matchScore, reasons };
  });

  scored.sort((a, b) => b.matchScore - a.matchScore);
  return scored.slice(0, count);
}

function createActionItem(
  type: ActionItem['type'],
  activity: Activity,
  matchScore: number,
  reasons: string[],
  user: User
): ActionItem {
  return {
    id: `action_${type}_${activity.id}`,
    type,
    title: activity.title,
    description: activity.description,
    duration: activity.duration,
    groupSize: activity.maxParticipants,
    frictionLevel:
      matchScore >= 80 ? 'low' : matchScore >= 60 ? 'medium' : 'high',
    constraints: user.constraints,
    activity,
    completed: false,
  };
}

/**
 * Generate a full weekly action plan for a user.
 */
export function generateActionPlan(user: User): WeeklyPlan {
  const actions: ActionItem[] = [];

  // 1. Immediate Action (low friction)
  const best = selectBestActivities(user, 1);
  if (best[0]) {
    actions.push(
      createActionItem('attend', best[0].activity, best[0].matchScore, best[0].reasons, user)
    );
  }

  // 2. Reach Out action
  actions.push({
    id: 'action_reach_1',
    type: 'reach_out',
    title: 'Reach out to someone you know',
    description:
      'Send a simple message to someone you\'ve lost touch with. Even a "Hey, how are you?" can reignite a connection.',
    duration: 5,
    groupSize: 1,
    frictionLevel: 'low',
    constraints: [],
    activity: ACTIVITY_POOL[1], // coffee as proxy
    completed: false,
  });

  // 3. Explore action (slightly higher friction)
  const explore = selectBestActivities(user, 2);
  if (explore[1]) {
    actions.push(
      createActionItem('explore', explore[1].activity, explore[1].matchScore, explore[1].reasons, user)
    );
  }

  // 4. Backup option (solo-friendly)
  actions.push({
    id: 'action_backup_1',
    type: 'backup',
    title: 'Solo-friendly café visit',
    description:
      'Visit a recommended café that\'s welcoming to solo visitors. Sometimes just being around people helps.',
    duration: 30,
    groupSize: 1,
    frictionLevel: 'low',
    constraints: [],
    activity: ACTIVITY_POOL[1],
    completed: false,
  });

  // Support Activation
  const supportActivation: SupportActivation = {
    reconnectDormantTies: user.riskLevel === 'high' || user.riskLevel === 'critical',
    lowPressureInteractions: user.constraints.includes('social_anxiety'),
    accountabilityBuddy: user.riskLevel === 'critical',
    suggestions: [],
  };

  if (supportActivation.reconnectDormantTies) {
    supportActivation.suggestions.push(
      'Think of one person you used to enjoy spending time with. Send them a short, warm message.'
    );
  }
  if (supportActivation.lowPressureInteractions) {
    supportActivation.suggestions.push(
      'Start with activities that don\'t require talking — being present is enough.'
    );
  }
  if (supportActivation.accountabilityBuddy) {
    supportActivation.suggestions.push(
      'We\'ll pair you with someone who can gently encourage you to follow through.'
    );
  }

  // Resilience Support
  const resilienceSupport: ResilienceSupport = {
    lighterCommitments: user.riskLevel === 'critical',
    highSuccessActivities: user.riskLevel === 'high' || user.riskLevel === 'critical',
    positiveFeedbackLoop: true,
    encouragementMessage:
      user.riskLevel === 'critical'
        ? 'Remember: just showing up is a victory. Every small step counts.'
        : user.riskLevel === 'high'
          ? 'You\'re doing something brave by reaching out. We\'ll make it as easy as possible.'
          : 'Building social momentum is like building any habit — consistency beats intensity.',
  };

  return {
    userId: user.id,
    weekStart: new Date().toISOString(),
    actions,
    supportActivation,
    resilienceSupport,
  };
}

/**
 * Adapt plan based on participation feedback.
 */
export function adaptPlan(
  currentPlan: WeeklyPlan,
  participation: { attended: boolean; satisfaction: number; dropOffReason?: string }
): WeeklyPlan {
  const adapted = { ...currentPlan, actions: [...currentPlan.actions] };

  if (!participation.attended) {
    // Reduce friction further
    for (const action of adapted.actions) {
      if (action.frictionLevel === 'medium') action.frictionLevel = 'low';
      if (action.groupSize > 4) action.groupSize = 4;
    }
  }

  if (participation.satisfaction >= 4) {
    // Increase social exposure slightly
    const exploreAction = adapted.actions.find((a) => a.type === 'explore');
    if (exploreAction) {
      exploreAction.groupSize = Math.min(exploreAction.groupSize + 2, 10);
    }
  }

  if (participation.dropOffReason === 'too_anxious') {
    adapted.resilienceSupport = {
      ...adapted.resilienceSupport!,
      lighterCommitments: true,
      encouragementMessage:
        'It\'s completely okay to step back. We\'ll find something even more comfortable for you.',
    };
  }

  return adapted;
}

export { ACTIVITY_POOL };
