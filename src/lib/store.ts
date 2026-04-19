// ============================================================
// Global State Store (Zustand)
// Manages user session, assessment, plan, and simulation state
// ============================================================

import { create } from 'zustand';
import {
  User,
  LonelinessAssessment,
  WeeklyPlan,
  SimulatedUser,
  GroupFormation,
  MapCluster,
  RiskLevel,
  LifeStage,
  Constraint,
  Recommendation,
} from './types';
import {
  calculateLonelinessScore,
  determineRiskLevel,
  identifyConstraints,
} from './scoring';
import { generateActionPlan, ACTIVITY_POOL } from './actionPlan';
import {
  generateSimulatedUsers,
  generateMapClusters,
  simulateGroupFormations,
  generateSimulationTimeline,
} from './simulation';
import { generateRecommendations } from './recommendations';

interface OnboardingData {
  name: string;
  age: number;
  lifeStage: LifeStage;
  interests: string[];
  location: { lat: number; lng: number; city: string };
}

interface AppState {
  // App phase
  phase: 'landing' | 'onboarding' | 'assessment' | 'results' | 'dashboard';
  setPhase: (phase: AppState['phase']) => void;

  // User
  user: User | null;
  setUser: (user: User) => void;

  // Onboarding
  onboardingData: Partial<OnboardingData>;
  setOnboardingData: (data: Partial<OnboardingData>) => void;
  completeOnboarding: (data: OnboardingData) => void;

  // Assessment
  assessmentAnswers: { questionId: string; value: number }[];
  setAssessmentAnswers: (answers: { questionId: string; value: number }[]) => void;
  completeAssessment: () => void;

  // Plan
  weeklyPlan: WeeklyPlan | null;
  generatePlan: () => void;

  // Recommendations
  recommendations: Recommendation[];
  generateRecs: () => void;

  // Simulation
  simulatedUsers: SimulatedUser[];
  mapClusters: MapCluster[];
  groupFormations: GroupFormation[];
  simulationEvents: { time: number; event: string; type: string }[];
  activeEventIndex: number;
  startSimulation: () => void;
  tickSimulation: () => void;

  // Map
  selectedCluster: MapCluster | null;
  setSelectedCluster: (cluster: MapCluster | null) => void;
}

export const useStore = create<AppState>((set, get) => ({
  // Phase
  phase: 'landing',
  setPhase: (phase) => set({ phase }),

  // User
  user: null,
  setUser: (user) => set({ user }),

  // Onboarding
  onboardingData: {},
  setOnboardingData: (data) =>
    set((state) => ({
      onboardingData: { ...state.onboardingData, ...data },
    })),
  completeOnboarding: (data) => {
    set({ onboardingData: data });
    // Don't create user yet — wait for assessment
  },

  // Assessment
  assessmentAnswers: [],
  setAssessmentAnswers: (answers) => set({ assessmentAnswers: answers }),
  completeAssessment: () => {
    const state = get();
    const score = calculateLonelinessScore(state.assessmentAnswers);
    const riskLevel = determineRiskLevel(score);
    const onboarding = state.onboardingData;

    const constraints = identifyConstraints(
      state.assessmentAnswers,
      onboarding.lifeStage || 'young_professional'
    );

    const user: User = {
      id: 'user_001',
      name: onboarding.name || 'User',
      age: onboarding.age || 30,
      lifeStage: onboarding.lifeStage || 'young_professional',
      location: onboarding.location || { lat: 51.5074, lng: -0.1278, city: 'London' },
      lonelinessScore: score,
      riskLevel,
      constraints,
      interests: onboarding.interests || [],
      onboardedAt: new Date().toISOString(),
      participationHistory: [],
    };

    set({ user, phase: 'results' });
  },

  // Plan
  weeklyPlan: null,
  generatePlan: () => {
    const state = get();
    if (!state.user) return;
    const plan = generateActionPlan(state.user);
    set({ weeklyPlan: plan });
  },

  // Recommendations
  recommendations: [],
  generateRecs: () => {
    const state = get();
    if (!state.user) return;

    const hour = new Date().getHours();
    const timeOfDay =
      hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening';

    const recs = generateRecommendations({
      user: state.user,
      nearbyUsers: { count: 12, avgScore: 45 },
      timeOfDay,
      dayOfWeek: new Date().toLocaleDateString('en', { weekday: 'long' }),
    });

    set({ recommendations: recs });
  },

  // Simulation
  simulatedUsers: [],
  mapClusters: [],
  groupFormations: [],
  simulationEvents: [],
  activeEventIndex: -1,
  startSimulation: () => {
    const users = generateSimulatedUsers(35);
    const clusters = generateMapClusters(users);
    const formations = simulateGroupFormations(users, ACTIVITY_POOL);
    const timeline = generateSimulationTimeline();

    set({
      simulatedUsers: users,
      mapClusters: clusters,
      groupFormations: formations,
      simulationEvents: timeline,
      activeEventIndex: 0,
    });
  },
  tickSimulation: () => {
    set((state) => ({
      activeEventIndex: Math.min(
        state.activeEventIndex + 1,
        state.simulationEvents.length - 1
      ),
    }));
  },
  selectedCluster: null,
  setSelectedCluster: (cluster) => set({ selectedCluster: cluster }),
}));
