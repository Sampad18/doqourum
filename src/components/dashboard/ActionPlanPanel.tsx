'use client';

import { useStore } from '@/lib/store';
import { motion } from 'framer-motion';
import {
  Target,
  Clock,
  Users,
  CheckCircle,
  Circle,
  ArrowRight,
  Heart,
  Shield,
  Sparkles,
  MapPin,
  MessageCircle,
  Coffee,
} from 'lucide-react';

const TYPE_ICONS: Record<string, React.ReactNode> = {
  attend: <MapPin className="w-4 h-4" />,
  reach_out: <MessageCircle className="w-4 h-4" />,
  explore: <Sparkles className="w-4 h-4" />,
  backup: <Coffee className="w-4 h-4" />,
};

const TYPE_LABELS: Record<string, string> = {
  attend: 'Attend',
  reach_out: 'Reach Out',
  explore: 'Explore',
  backup: 'Backup Option',
};

const FRICTION_COLORS: Record<string, { bg: string; text: string }> = {
  low: { bg: 'rgba(0,184,148,0.1)', text: '#00b894' },
  medium: { bg: 'rgba(253,203,110,0.1)', text: '#fdcb6e' },
  high: { bg: 'rgba(255,118,117,0.1)', text: '#ff7675' },
};

export function ActionPlanPanel() {
  const { user, weeklyPlan } = useStore();

  if (!user || !weeklyPlan) {
    return (
      <div className="text-center py-16 text-[#6a6a85]">
        <Target className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p>Generating your action plan...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6c5ce7] to-[#a29bfe] flex items-center justify-center">
            <Target className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Your Plan This Week</h2>
            <p className="text-sm text-[#6a6a85]">
              Tailored to your situation. Progress at your own pace.
            </p>
          </div>
        </div>
      </div>

      {/* Action items */}
      <div className="space-y-4 mb-8">
        {weeklyPlan.actions.map((action, i) => {
          const friction = FRICTION_COLORS[action.frictionLevel];
          return (
            <motion.div
              key={action.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="card p-6"
            >
              <div className="flex items-start gap-4">
                {/* Action type icon */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: friction.bg, color: friction.text }}
                >
                  {TYPE_ICONS[action.type]}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-xs font-mono uppercase text-[#6c5ce7]">
                      {TYPE_LABELS[action.type]}
                    </span>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: friction.bg,
                        color: friction.text,
                      }}
                    >
                      {action.frictionLevel} friction
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold mb-1">{action.title}</h3>
                  <p className="text-sm text-[#a0a0b8] mb-3">
                    {action.description}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-[#6a6a85]">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {action.duration} min
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {action.groupSize === 1
                        ? 'Solo'
                        : `${action.groupSize} people max`}
                    </span>
                    {action.activity.cost === 'free' && (
                      <span className="text-[#00b894]">✓ Free</span>
                    )}
                  </div>
                </div>

                {/* Action button */}
                <button
                  className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    action.completed
                      ? 'bg-[#00b894]/10 text-[#00b894]'
                      : 'btn-primary text-sm px-4 py-2'
                  }`}
                >
                  {action.completed ? (
                    <span className="flex items-center gap-1">
                      <CheckCircle className="w-4 h-4" />
                      Done
                    </span>
                  ) : (
                    <span className="flex items-center gap-1">
                      Start
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  )}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Support & Resilience */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Support Activation */}
        {weeklyPlan.supportActivation && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="card p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-5 h-5 text-[#fd79a8]" />
              <h3 className="font-semibold">Support Activation</h3>
            </div>
            <div className="space-y-3">
              {weeklyPlan.supportActivation.reconnectDormantTies && (
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-[#00b894] mt-0.5 shrink-0" />
                  <span className="text-sm text-[#a0a0b8]">
                    Reconnect with someone you've lost touch with
                  </span>
                </div>
              )}
              {weeklyPlan.supportActivation.lowPressureInteractions && (
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-[#00b894] mt-0.5 shrink-0" />
                  <span className="text-sm text-[#a0a0b8]">
                    Start with low-pressure interactions
                  </span>
                </div>
              )}
              {weeklyPlan.supportActivation.accountabilityBuddy && (
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-[#00b894] mt-0.5 shrink-0" />
                  <span className="text-sm text-[#a0a0b8]">
                    Get paired with an accountability buddy
                  </span>
                </div>
              )}
              {weeklyPlan.supportActivation.suggestions.map((suggestion, i) => (
                <div key={i} className="p-3 rounded-lg bg-[#12121a] text-sm text-[#a0a0b8]">
                  💡 {suggestion}
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Resilience Support */}
        {weeklyPlan.resilienceSupport && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="card p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-5 h-5 text-[#74b9ff]" />
              <h3 className="font-semibold">Resilience Support</h3>
            </div>
            <div className="space-y-3">
              {weeklyPlan.resilienceSupport.lighterCommitments && (
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-[#00b894] mt-0.5 shrink-0" />
                  <span className="text-sm text-[#a0a0b8]">
                    Lighter commitments with higher success probability
                  </span>
                </div>
              )}
              {weeklyPlan.resilienceSupport.highSuccessActivities && (
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-[#00b894] mt-0.5 shrink-0" />
                  <span className="text-sm text-[#a0a0b8]">
                    Activities chosen for guaranteed positive experience
                  </span>
                </div>
              )}
              {weeklyPlan.resilienceSupport.positiveFeedbackLoop && (
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-[#00b894] mt-0.5 shrink-0" />
                  <span className="text-sm text-[#a0a0b8]">
                    Positive reinforcement after participation
                  </span>
                </div>
              )}
              <div className="p-3 rounded-lg bg-[#6c5ce7]/10 border border-[#6c5ce7]/20 text-sm text-[#a29bfe]">
                {weeklyPlan.resilienceSupport.encouragementMessage}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Key principle */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-6 text-center text-sm text-[#6a6a85]"
      >
        <strong className="text-[#a0a0b8]">Key principle:</strong> Don't
        overwhelm. Progressively unlock social exposure.
      </motion.div>
    </div>
  );
}
