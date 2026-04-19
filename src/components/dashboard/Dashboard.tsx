'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useStore } from '@/lib/store';
import { motion } from 'framer-motion';
import {
  Heart,
  MapPin,
  Target,
  Users,
  Activity,
  Bell,
  Sparkles,
  ChevronRight,
  Clock,
  Zap,
} from 'lucide-react';
import { ActionPlanPanel } from './ActionPlanPanel';
import { RecommendationsPanel } from './RecommendationsPanel';
import { SimulationFeed } from './SimulationFeed';

const LonelinessMap = dynamic(
  () => import('./LonelinessMap').then((mod) => ({ default: mod.LonelinessMap })),
  { ssr: false, loading: () => <MapSkeleton /> }
);

function MapSkeleton() {
  return (
    <div className="w-full h-full bg-[#1a1a2e] rounded-2xl flex items-center justify-center">
      <div className="text-center">
        <MapPin className="w-8 h-8 text-[#6c5ce7] mx-auto mb-2 animate-pulse" />
        <p className="text-sm text-[#6a6a85]">Loading map...</p>
      </div>
    </div>
  );
}

type Tab = 'map' | 'plan' | 'recommendations' | 'activity';

export function Dashboard() {
  const { user, weeklyPlan, recommendations, simulationEvents, activeEventIndex, tickSimulation } =
    useStore();
  const [activeTab, setActiveTab] = useState<Tab>('map');

  // Auto-advance simulation
  useEffect(() => {
    if (activeEventIndex < 0) return;
    const interval = setInterval(() => {
      tickSimulation();
    }, 3000);
    return () => clearInterval(interval);
  }, [activeEventIndex, tickSimulation]);

  if (!user) return null;

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'map', label: 'Connection Map', icon: <MapPin className="w-4 h-4" /> },
    { id: 'plan', label: 'My Plan', icon: <Target className="w-4 h-4" /> },
    { id: 'recommendations', label: 'For You', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'activity', label: 'Live Activity', icon: <Activity className="w-4 h-4" /> },
  ];

  const riskColors: Record<string, string> = {
    low: '#00b894',
    moderate: '#fdcb6e',
    high: '#74b9ff',
    critical: '#ff7675',
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <header className="border-b border-[#2a2a45] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#6c5ce7] to-[#fd79a8] flex items-center justify-center">
              <Heart className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">
                Welcome back, {user.name}
              </h1>
              <p className="text-xs text-[#6a6a85]">Your social coordination hub</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Score badge */}
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium"
              style={{
                backgroundColor: `${riskColors[user.riskLevel]}15`,
                color: riskColors[user.riskLevel],
              }}
            >
              <Zap className="w-3.5 h-3.5" />
              Score: {user.lonelinessScore}
            </div>

            {/* Notification */}
            <button className="relative w-9 h-9 rounded-xl bg-[#1a1a2e] border border-[#2a2a45] flex items-center justify-center hover:border-[#6c5ce7]/50 transition-colors">
              <Bell className="w-4 h-4 text-[#a0a0b8]" />
              {simulationEvents.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#fd79a8] text-[10px] text-white flex items-center justify-center">
                  {Math.min(simulationEvents.length, 9)}
                </span>
              )}
            </button>

            {/* Avatar */}
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#6c5ce7] to-[#a29bfe] flex items-center justify-center text-sm font-bold text-white">
              {user.name.charAt(0).toUpperCase()}
            </div>
          </div>
        </div>
      </header>

      {/* Tab navigation */}
      <div className="border-b border-[#2a2a45] px-6">
        <div className="max-w-7xl mx-auto flex items-center gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all ${
                activeTab === tab.id
                  ? 'border-[#6c5ce7] text-[#a29bfe]'
                  : 'border-transparent text-[#6a6a85] hover:text-[#a0a0b8]'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 px-6 py-6">
        <div className="max-w-7xl mx-auto">
          {activeTab === 'map' && (
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="card overflow-hidden"
                  style={{ height: '520px' }}
                >
                  <LonelinessMap />
                </motion.div>
              </div>
              <div className="space-y-4">
                {/* Quick stats */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="card p-5"
                >
                  <h3 className="text-sm font-medium text-[#a0a0b8] mb-4">
                    Your Profile
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-[#6a6a85]">Risk Level</span>
                      <span
                        className="text-sm font-medium"
                        style={{ color: riskColors[user.riskLevel] }}
                      >
                        {user.riskLevel.charAt(0).toUpperCase() + user.riskLevel.slice(1)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-[#6a6a85]">Life Stage</span>
                      <span className="text-sm font-medium">
                        {user.lifeStage.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-[#6a6a85]">Constraints</span>
                      <span className="text-sm font-medium">
                        {user.constraints.length > 0 ? user.constraints.length : 'None'}
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* Live feed */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <SimulationFeed />
                </motion.div>
              </div>
            </div>
          )}

          {activeTab === 'plan' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <ActionPlanPanel />
            </motion.div>
          )}

          {activeTab === 'recommendations' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <RecommendationsPanel />
            </motion.div>
          )}

          {activeTab === 'activity' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid lg:grid-cols-2 gap-6"
            >
              {/* Group formations */}
              <div className="card p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#a29bfe]" />
                  Groups Forming Now
                </h3>
                <GroupFormationsList />
              </div>

              {/* Simulation timeline */}
              <div className="card p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-[#00b894]" />
                  Live Activity Feed
                </h3>
                <SimulationFeed expanded />
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

function GroupFormationsList() {
  const { groupFormations } = useStore();

  if (groupFormations.length === 0) {
    return (
      <div className="text-center py-8 text-[#6a6a85]">
        <Users className="w-8 h-8 mx-auto mb-2 opacity-50" />
        <p className="text-sm">Groups are forming... Check back soon!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {groupFormations.map((group, i) => (
        <motion.div
          key={group.id}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
          className="p-4 rounded-xl bg-[#12121a] border border-[#2a2a45] hover:border-[#6c5ce7]/30 transition-colors"
        >
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-medium text-sm">{group.activity.title}</h4>
            <span
              className={`text-xs px-2 py-0.5 rounded-full ${
                group.status === 'confirmed'
                  ? 'bg-[#00b894]/15 text-[#00b894]'
                  : 'bg-[#fdcb6e]/15 text-[#fdcb6e]'
              }`}
            >
              {group.status === 'confirmed' ? 'Confirmed' : 'Forming'}
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs text-[#6a6a85]">
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              {group.members.length} joined
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {group.activity.duration} min
            </span>
            <span>{group.activity.cost === 'free' ? '✓ Free' : `£${group.activity.cost}`}</span>
          </div>
          <div className="flex items-center gap-1 mt-2">
            {group.members.slice(0, 5).map((member) => (
              <span
                key={member.id}
                className="w-6 h-6 rounded-full bg-[#2a2a45] flex items-center justify-center text-xs"
                title={member.name}
              >
                {member.avatar}
              </span>
            ))}
            {group.members.length > 5 && (
              <span className="text-xs text-[#6a6a85] ml-1">
                +{group.members.length - 5} more
              </span>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
