'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import { motion, AnimatePresence } from 'framer-motion';
import { LifeStage } from '@/lib/types';
import {
  ArrowRight,
  ArrowLeft,
  User,
  MapPin,
  Heart,
  Sparkles,
} from 'lucide-react';

const LIFE_STAGES: { value: LifeStage; label: string; emoji: string }[] = [
  { value: 'student', label: 'Student', emoji: '🎓' },
  { value: 'young_professional', label: 'Young Professional', emoji: '💼' },
  { value: 'new_parent', label: 'New Parent', emoji: '👶' },
  { value: 'mid_career', label: 'Mid-Career', emoji: '📊' },
  { value: 'retired', label: 'Retired', emoji: '🌅' },
  { value: 'between_jobs', label: 'Between Jobs', emoji: '🔄' },
  { value: 'recently_moved', label: 'Recently Moved', emoji: '🏠' },
  { value: 'bereaved', label: 'Bereaved', emoji: '🕊️' },
];

const INTERESTS = [
  'Walking', 'Coffee', 'Art', 'Music', 'Reading', 'Cooking',
  'Sports', 'Yoga', 'Gardening', 'Photography', 'Board Games',
  'Food', 'Film', 'Nature', 'Volunteering', 'Wellness',
];

export function OnboardingFlow() {
  const { setPhase, setOnboardingData, completeOnboarding } = useStore();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [lifeStage, setLifeStage] = useState<LifeStage | null>(null);
  const [interests, setInterests] = useState<string[]>([]);
  const [city, setCity] = useState('London');

  const toggleInterest = (interest: string) => {
    setInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  };

  const handleComplete = () => {
    completeOnboarding({
      name: name || 'User',
      age: parseInt(age) || 30,
      lifeStage: lifeStage || 'young_professional',
      interests,
      location: { lat: 51.5074, lng: -0.1278, city: city || 'London' },
    });
    setPhase('assessment');
  };

  const canProceed = () => {
    switch (step) {
      case 0: return name.length > 0;
      case 1: return lifeStage !== null;
      case 2: return interests.length >= 1;
      case 3: return true;
      default: return true;
    }
  };

  const steps = [
    // Step 0: Name & Age
    <motion.div
      key="name"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="max-w-md mx-auto"
    >
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#6c5ce7] to-[#a29bfe] flex items-center justify-center mb-8">
        <User className="w-8 h-8 text-white" />
      </div>
      <h2 className="text-3xl font-bold mb-2">What should we call you?</h2>
      <p className="text-[#a0a0b8] mb-8">
        First name is fine. This stays private.
      </p>
      <div className="space-y-4">
        <div>
          <label className="block text-sm text-[#a0a0b8] mb-2">Your name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full px-4 py-3 rounded-xl bg-[#1a1a2e] border border-[#2a2a45] text-white placeholder-[#6a6a85] focus:outline-none focus:border-[#6c5ce7] transition-colors"
          />
        </div>
        <div>
          <label className="block text-sm text-[#a0a0b8] mb-2">Your age</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="25"
            min="16"
            max="100"
            className="w-full px-4 py-3 rounded-xl bg-[#1a1a2e] border border-[#2a2a45] text-white placeholder-[#6a6a85] focus:outline-none focus:border-[#6c5ce7] transition-colors"
          />
        </div>
      </div>
    </motion.div>,

    // Step 1: Life Stage
    <motion.div
      key="lifestage"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="max-w-lg mx-auto"
    >
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#fd79a8] to-[#fdcb6e] flex items-center justify-center mb-8">
        <Heart className="w-8 h-8 text-white" />
      </div>
      <h2 className="text-3xl font-bold mb-2">What's your life stage?</h2>
      <p className="text-[#a0a0b8] mb-8">
        This helps us understand your context and tailor recommendations.
      </p>
      <div className="grid grid-cols-2 gap-3">
        {LIFE_STAGES.map((stage) => (
          <button
            key={stage.value}
            onClick={() => setLifeStage(stage.value)}
            className={`p-4 rounded-xl border text-left transition-all ${
              lifeStage === stage.value
                ? 'border-[#6c5ce7] bg-[#6c5ce7]/10'
                : 'border-[#2a2a45] bg-[#1a1a2e] hover:border-[#6c5ce7]/50'
            }`}
          >
            <span className="text-2xl">{stage.emoji}</span>
            <div className="mt-2 font-medium text-sm">{stage.label}</div>
          </button>
        ))}
      </div>
    </motion.div>,

    // Step 2: Interests
    <motion.div
      key="interests"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="max-w-lg mx-auto"
    >
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00b894] to-[#74b9ff] flex items-center justify-center mb-8">
        <Sparkles className="w-8 h-8 text-white" />
      </div>
      <h2 className="text-3xl font-bold mb-2">What interests you?</h2>
      <p className="text-[#a0a0b8] mb-8">
        Pick at least one. We'll use these to find activities you'll enjoy.
      </p>
      <div className="flex flex-wrap gap-2">
        {INTERESTS.map((interest) => (
          <button
            key={interest}
            onClick={() => toggleInterest(interest)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              interests.includes(interest)
                ? 'bg-[#6c5ce7] text-white'
                : 'bg-[#1a1a2e] border border-[#2a2a45] text-[#a0a0b8] hover:border-[#6c5ce7]/50'
            }`}
          >
            {interest}
          </button>
        ))}
      </div>
    </motion.div>,

    // Step 3: Location
    <motion.div
      key="location"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="max-w-md mx-auto"
    >
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#74b9ff] to-[#6c5ce7] flex items-center justify-center mb-8">
        <MapPin className="w-8 h-8 text-white" />
      </div>
      <h2 className="text-3xl font-bold mb-2">Where are you?</h2>
      <p className="text-[#a0a0b8] mb-8">
        We'll find activities and people near you. City level only — no exact
        location needed.
      </p>
      <div>
        <label className="block text-sm text-[#a0a0b8] mb-2">Your city</label>
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-[#1a1a2e] border border-[#2a2a45] text-white focus:outline-none focus:border-[#6c5ce7] transition-colors"
        >
          <option value="London">London</option>
          <option value="Manchester">Manchester</option>
          <option value="Birmingham">Birmingham</option>
          <option value="Edinburgh">Edinburgh</option>
          <option value="Bristol">Bristol</option>
        </select>
      </div>
      <div className="mt-6 p-4 rounded-xl bg-[#6c5ce7]/10 border border-[#6c5ce7]/20">
        <p className="text-sm text-[#a29bfe]">
          ✓ Your exact location is never stored. We only use city-level data to
          find nearby activities.
        </p>
      </div>
    </motion.div>,
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Progress bar */}
      <div className="px-8 pt-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-[#6a6a85]">
              Step {step + 1} of 4
            </span>
            <span className="text-sm text-[#6a6a85]">
              {Math.round(((step + 1) / 4) * 100)}%
            </span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-bar-fill"
              style={{
                width: `${((step + 1) / 4) * 100}%`,
                background: 'var(--gradient-primary)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center px-8 py-12">
        <div className="w-full max-w-2xl mx-auto">
          <AnimatePresence mode="wait">{steps[step]}</AnimatePresence>
        </div>
      </div>

      {/* Navigation */}
      <div className="px-8 py-8">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <button
            onClick={() => (step === 0 ? setPhase('landing') : setStep(step - 1))}
            className="btn-secondary px-6 py-3 flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            {step === 0 ? 'Home' : 'Back'}
          </button>

          <button
            onClick={() => {
              if (step === 3) {
                handleComplete();
              } else {
                setStep(step + 1);
              }
            }}
            disabled={!canProceed()}
            className={`btn-primary px-8 py-3 flex items-center gap-2 ${
              !canProceed() ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {step === 3 ? 'Start Assessment' : 'Continue'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
