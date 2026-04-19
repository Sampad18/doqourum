'use client';

import { useStore } from '@/lib/store';
import { LandingPage } from '@/components/landing/LandingPage';
import { OnboardingFlow } from '@/components/onboarding/OnboardingFlow';
import { AssessmentFlow } from '@/components/onboarding/AssessmentFlow';
import { ResultsPage } from '@/components/onboarding/ResultsPage';
import { Dashboard } from '@/components/dashboard/Dashboard';

export default function Home() {
  const phase = useStore((s) => s.phase);

  return (
    <main className="min-h-screen">
      {phase === 'landing' && <LandingPage />}
      {phase === 'onboarding' && <OnboardingFlow />}
      {phase === 'assessment' && <AssessmentFlow />}
      {phase === 'results' && <ResultsPage />}
      {phase === 'dashboard' && <Dashboard />}
    </main>
  );
}
