'use client';

import { useStore } from '@/lib/store';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Clock,
  Users,
  MapPin,
  Star,
  ArrowRight,
  CheckCircle,
  Zap,
} from 'lucide-react';

const CATEGORY_ICONS: Record<string, string> = {
  walk: '🚶',
  coffee: '☕',
  food: '🍽️',
  creative: '🎨',
  sports: '⚽',
  learning: '📚',
  volunteering: '🌱',
  social: '🎲',
  wellness: '🧘',
  outdoor: '🌿',
};

export function RecommendationsPanel() {
  const { recommendations, user } = useStore();

  if (!user || recommendations.length === 0) {
    return (
      <div className="text-center py-16 text-[#6a6a85]">
        <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p>Finding the best activities for you...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#fd79a8] to-[#fdcb6e] flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Recommended For You</h2>
            <p className="text-sm text-[#6a6a85]">
              A recommendation engine for human connection
            </p>
          </div>
        </div>
      </div>

      {/* Recommendations grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {recommendations.map((rec, i) => (
          <motion.div
            key={rec.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="card p-6 hover:border-[#6c5ce7]/40 transition-all group"
          >
            {/* Match score */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">
                  {CATEGORY_ICONS[rec.activity.category] || '🎯'}
                </span>
                <span className="text-xs font-mono uppercase text-[#6c5ce7]">
                  {rec.activity.category}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-[#fdcb6e]" />
                <span className="text-sm font-bold">
                  {rec.matchScore}%
                </span>
                <span className="text-xs text-[#6a6a85]">match</span>
              </div>
            </div>

            {/* Title & description */}
            <h3 className="text-lg font-semibold mb-1 group-hover:text-[#a29bfe] transition-colors">
              {rec.activity.title}
            </h3>
            <p className="text-sm text-[#a0a0b8] mb-4 line-clamp-2">
              {rec.activity.description}
            </p>

            {/* Match reasons */}
            <div className="space-y-1 mb-4">
              {rec.reasons.slice(0, 3).map((reason, ri) => (
                <div
                  key={ri}
                  className="text-xs text-[#a0a0b8] flex items-center gap-1"
                >
                  {reason}
                </div>
              ))}
            </div>

            {/* Activity details */}
            <div className="flex items-center gap-3 text-xs text-[#6a6a85] mb-4">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {rec.activity.duration} min
              </span>
              <span className="flex items-center gap-1">
                <Users className="w-3 h-3" />
                {rec.activity.currentParticipants}/{rec.activity.maxParticipants}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {rec.activity.location.name.split(',')[0]}
              </span>
              {rec.activity.cost === 'free' && (
                <span className="text-[#00b894] font-medium">Free</span>
              )}
            </div>

            {/* Fit scores */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#6a6a85]">Constraint fit</span>
                  <span className="text-[#a0a0b8]">{rec.constraintFit}%</span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-bar-fill"
                    style={{
                      width: `${rec.constraintFit}%`,
                      background: 'var(--accent-green)',
                    }}
                  />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#6a6a85]">Social fit</span>
                  <span className="text-[#a0a0b8]">{rec.socialFit}%</span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-bar-fill"
                    style={{
                      width: `${rec.socialFit}%`,
                      background: 'var(--accent-primary)',
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Action button */}
            <button className="w-full btn-primary py-2.5 text-sm flex items-center justify-center gap-2">
              <Zap className="w-4 h-4" />
              Join This Activity
              <ArrowRight className="w-3 h-3" />
            </button>
          </motion.div>
        ))}
      </div>

      {/* Explanation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-8 text-center"
      >
        <p className="text-sm text-[#6a6a85] max-w-lg mx-auto">
          <strong className="text-[#a0a0b8]">How this works:</strong> Our AI
          matches activities to your constraints, risk level, and social
          preferences. The more you participate, the better recommendations
          become.
        </p>
      </motion.div>
    </div>
  );
}
