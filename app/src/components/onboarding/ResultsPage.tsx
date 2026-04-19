'use client';

import { useStore } from '@/lib/store';
import { motion } from 'framer-motion';
import { getScoreMessage } from '@/lib/scoring';
import {
  ArrowRight,
  Heart,
  Shield,
  Users,
  MapPin,
  Sparkles,
  CheckCircle,
} from 'lucide-react';

export function ResultsPage() {
  const { user, setPhase, generatePlan, generateRecs, startSimulation } =
    useStore();

  if (!user) return null;

  const message = getScoreMessage(user.lonelinessScore, user.riskLevel);

  const riskColors: Record<string, { bg: string; text: string; border: string }> = {
    low: { bg: 'rgba(0,184,148,0.1)', text: '#00b894', border: 'rgba(0,184,148,0.3)' },
    moderate: { bg: 'rgba(253,203,110,0.1)', text: '#fdcb6e', border: 'rgba(253,203,110,0.3)' },
    high: { bg: 'rgba(116,185,255,0.1)', text: '#74b9ff', border: 'rgba(116,185,255,0.3)' },
    critical: { bg: 'rgba(255,118,117,0.1)', text: '#ff7675', border: 'rgba(255,118,117,0.3)' },
  };

  const colors = riskColors[user.riskLevel];

  const handleContinue = () => {
    generatePlan();
    generateRecs();
    startSimulation();
    setPhase('dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-8 py-12">
      <div className="max-w-2xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Score visualization */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2, type: 'spring' }}
            className="relative w-48 h-48 mx-auto mb-8"
          >
            <svg viewBox="0 0 200 200" className="w-full h-full">
              {/* Background circle */}
              <circle
                cx="100"
                cy="100"
                r="85"
                fill="none"
                stroke="#2a2a45"
                strokeWidth="8"
              />
              {/* Score arc */}
              <motion.circle
                cx="100"
                cy="100"
                r="85"
                fill="none"
                stroke={colors.text}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 85}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 85 }}
                animate={{
                  strokeDashoffset:
                    2 * Math.PI * 85 * (1 - user.lonelinessScore / 100),
                }}
                transition={{ duration: 1.5, delay: 0.5 }}
                transform="rotate(-90 100 100)"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold" style={{ color: colors.text }}>
                {user.lonelinessScore}
              </span>
              <span className="text-xs text-[#6a6a85] uppercase tracking-wider mt-1">
                Social Connection Score
              </span>
            </div>
          </motion.div>

          {/* Risk level badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
            style={{
              backgroundColor: colors.bg,
              color: colors.text,
              border: `1px solid ${colors.border}`,
            }}
          >
            <Shield className="w-4 h-4" />
            {user.riskLevel.charAt(0).toUpperCase() + user.riskLevel.slice(1)} Risk
          </motion.div>

          {/* Message */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <h1 className="text-3xl font-bold mb-3">{message.headline}</h1>
            <p className="text-[#a0a0b8] text-lg mb-2">{message.description}</p>
            <p className="text-[#a29bfe]">{message.encouragement}</p>
          </motion.div>

          {/* What happens next */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
            className="mt-12 card p-8 text-left"
          >
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#a29bfe]" />
              What happens next
            </h3>
            <div className="space-y-4">
              {[
                {
                  icon: <MapPin className="w-5 h-5" />,
                  title: 'Connection Map',
                  desc: 'See others near you who feel similarly — you\'re not alone',
                },
                {
                  icon: <CheckCircle className="w-5 h-5" />,
                  title: 'Your Action Plan',
                  desc: 'A tailored weekly plan with activities matched to your situation',
                },
                {
                  icon: <Users className="w-5 h-5" />,
                  title: 'Real Connections',
                  desc: 'Join activities with people who understand — at your own pace',
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 p-3 rounded-lg hover:bg-[#222240] transition-colors"
                >
                  <div className="text-[#a29bfe] mt-0.5">{item.icon}</div>
                  <div>
                    <div className="font-medium text-sm">{item.title}</div>
                    <div className="text-sm text-[#a0a0b8]">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
            className="mt-10"
          >
            <button
              onClick={handleContinue}
              className="btn-primary text-lg px-10 py-4 inline-flex items-center gap-3"
            >
              <Heart className="w-5 h-5" />
              Go to My Dashboard
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>

          {/* Privacy note */}
          <p className="text-xs text-[#6a6a85] mt-6">
            Your assessment is private and anonymous. No one else can see your
            individual score.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
