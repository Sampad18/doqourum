// ============================================================
// Doqourum — Core Type Definitions
// ============================================================

export interface User {
  id: string;
  name: string;
  age: number;
  lifeStage: LifeStage;
  location: { lat: number; lng: number; city: string };
  lonelinessScore: number; // 0-100
  riskLevel: RiskLevel;
  constraints: Constraint[];
  interests: string[];
  onboardedAt: string;
  weeklyPlan?: WeeklyPlan;
  participationHistory: ParticipationRecord[];
}

export type LifeStage =
  | 'student'
  | 'young_professional'
  | 'new_parent'
  | 'mid_career'
  | 'retired'
  | 'between_jobs'
  | 'recently_moved'
  | 'bereaved';

export type RiskLevel = 'low' | 'moderate' | 'high' | 'critical';

export type Constraint =
  | 'cost'
  | 'time'
  | 'confidence'
  | 'mobility'
  | 'social_anxiety'
  | 'childcare'
  | 'work_schedule'
  | 'transport';

export interface LonelinessAssessment {
  userId: string;
  answers: AssessmentAnswer[];
  score: number;
  riskLevel: RiskLevel;
  timestamp: string;
}

export interface AssessmentAnswer {
  questionId: string;
  value: number; // 1-5 scale
}

export interface WeeklyPlan {
  userId: string;
  weekStart: string;
  actions: ActionItem[];
  supportActivation?: SupportActivation;
  resilienceSupport?: ResilienceSupport;
}

export interface ActionItem {
  id: string;
  type: 'attend' | 'reach_out' | 'explore' | 'backup';
  title: string;
  description: string;
  duration: number; // minutes
  groupSize: number;
  frictionLevel: 'low' | 'medium' | 'high';
  constraints: Constraint[];
  activity: Activity;
  completed: boolean;
  scheduledDate?: string;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  category: ActivityCategory;
  location: { lat: number; lng: number; name: string };
  dateTime: string;
  duration: number;
  maxParticipants: number;
  currentParticipants: number;
  cost: 'free' | 'low' | 'moderate';
  accessibility: string[];
  tags: string[];
}

export type ActivityCategory =
  | 'walk'
  | 'coffee'
  | 'food'
  | 'creative'
  | 'sports'
  | 'learning'
  | 'volunteering'
  | 'social'
  | 'wellness'
  | 'outdoor';

export interface SupportActivation {
  reconnectDormantTies: boolean;
  lowPressureInteractions: boolean;
  accountabilityBuddy: boolean;
  suggestions: string[];
}

export interface ResilienceSupport {
  lighterCommitments: boolean;
  highSuccessActivities: boolean;
  positiveFeedbackLoop: boolean;
  encouragementMessage: string;
}

export interface ParticipationRecord {
  activityId: string;
  attended: boolean;
  satisfaction: number; // 1-5
  date: string;
  dropOffReason?: string;
}

export interface MapCluster {
  id: string;
  center: { lat: number; lng: number };
  radius: number;
  userCount: number;
  avgScore: number;
  riskLevel: RiskLevel;
  lifeStages: LifeStage[];
  message: string;
}

export interface SimulatedUser {
  id: string;
  name: string;
  avatar: string;
  lonelinessScore: number;
  riskLevel: RiskLevel;
  lifeStage: LifeStage;
  location: { lat: number; lng: number };
  status: 'browsing' | 'joining' | 'confirmed' | 'active';
  currentActivity?: string;
}

export interface GroupFormation {
  id: string;
  activity: Activity;
  members: SimulatedUser[];
  status: 'forming' | 'confirmed' | 'completed';
  createdAt: string;
}

export interface Recommendation {
  id: string;
  activity: Activity;
  matchScore: number; // 0-100
  reasons: string[];
  constraintFit: number;
  socialFit: number;
}
