'use client';

import { useStore } from '@/lib/store';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  Activity,
  MessageCircle,
  CheckCircle,
  Zap,
} from 'lucide-react';

const TYPE_ICONS: Record<string, React.ReactNode> = {
  join: <Users className="w-3.5 h-3.5" />,
  form: <Zap className="w-3.5 h-3.5" />,
  complete: <CheckCircle className="w-3.5 h-3.5" />,
  message: <MessageCircle className="w-3.5 h-3.5" />,
};

const TYPE_COLORS: Record<string, string> = {
  join: '#74b9ff',
  form: '#fdcb6e',
  complete: '#00b894',
  message: '#a29bfe',
};

interface SimulationFeedProps {
  expanded?: boolean;
}

export function SimulationFeed({ expanded = false }: SimulationFeedProps) {
  const { simulationEvents, activeEventIndex } = useStore();

  const visibleEvents = expanded
    ? simulationEvents.slice(0, activeEventIndex + 1).reverse()
    : simulationEvents
        .slice(Math.max(0, activeEventIndex - 2), activeEventIndex + 1)
        .reverse();

  return (
    <div className="card p-5">
      <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[#00b894] animate-pulse" />
        Live Activity
      </h3>

      <div className={`space-y-2 ${expanded ? 'max-h-[400px]' : 'max-h-[200px]'} overflow-y-auto`}>
        <AnimatePresence>
          {visibleEvents.map((event, i) => {
            const color = TYPE_COLORS[event.type] || '#a0a0b8';
            const icon = TYPE_ICONS[event.type] || <Activity className="w-3.5 h-3.5" />;

            return (
              <motion.div
                key={`${event.time}-${i}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-[#222240] transition-colors"
              >
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: `${color}15`,
                    color,
                  }}
                >
                  {icon}
                </div>
                <p className="text-xs text-[#a0a0b8] leading-relaxed">
                  {event.event}
                </p>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {simulationEvents.length === 0 && (
          <div className="text-center py-4 text-xs text-[#6a6a85]">
            Waiting for activity...
          </div>
        )}
      </div>

      {!expanded && activeEventIndex >= 0 && (
        <div className="mt-3 pt-3 border-t border-[#2a2a45]">
          <div className="flex items-center justify-between text-xs text-[#6a6a85]">
            <span>
              {activeEventIndex + 1}/{simulationEvents.length} events
            </span>
            <span className="flex items-center gap-1 text-[#00b894]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00b894] animate-pulse" />
              Real-time
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
