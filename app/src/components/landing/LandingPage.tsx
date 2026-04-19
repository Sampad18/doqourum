'use client';

import { useStore } from '@/lib/store';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Users,
  MapPin,
  Heart,
  ArrowRight,
  Shield,
  Zap,
  Globe,
} from 'lucide-react';

export function LandingPage() {
  const setPhase = useStore((s) => s.setPhase);

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full opacity-20"
          style={{
            background:
              'radial-gradient(circle, rgba(108,92,231,0.3) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full opacity-15"
          style={{
            background:
              'radial-gradient(circle, rgba(253,121,168,0.3) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6c5ce7] to-[#fd79a8] flex items-center justify-center">
            <Heart className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold gradient-text">
            Doqourum
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setPhase('onboarding')}
            className="btn-secondary text-sm px-5 py-2.5"
          >
            Sign In
          </button>
          <button
            onClick={() => setPhase('onboarding')}
            className="btn-primary text-sm px-5 py-2.5"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 pt-20 pb-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light text-sm text-[#a29bfe] mb-8">
              <Sparkles className="w-4 h-4" />
              Built for Doqourum — AI Products That Matter
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
              <span className="gradient-text">No one should</span>
              <br />
              <span className="text-white">feel alone in</span>
              <br />
              <span className="gradient-text-warm">a crowd.</span>
            </h1>

            <p className="text-lg text-[#a0a0b8] leading-relaxed mb-10 max-w-lg">
              A social coordination layer that transforms how people discover
              and participate in community life. Powered by AI that understands
              loneliness — and knows how to help.
            </p>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setPhase('onboarding')}
                className="btn-primary text-lg px-8 py-4 flex items-center gap-3"
              >
                Start Your Journey
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => setPhase('dashboard')}
                className="btn-secondary px-6 py-4 text-[#a0a0b8]"
              >
                See Live Demo
              </button>
            </div>

            <div className="flex items-center gap-8 mt-12 text-sm text-[#6a6a85]">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#00b894]" />
                Fully Anonymous
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#fdcb6e]" />
                AI-Powered
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#74b9ff]" />
                Multi-City
              </div>
            </div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Central glow */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 rounded-full animate-pulse-glow flex items-center justify-center"
                  style={{ background: 'rgba(108,92,231,0.1)' }}>
                  <Heart className="w-16 h-16 text-[#a29bfe]" />
                </div>
              </div>

              {/* Orbiting elements */}
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <motion.div
                  key={i}
                  className="absolute w-12 h-12 rounded-full glass flex items-center justify-center text-lg"
                  style={{
                    top: `${50 + 38 * Math.sin((i * Math.PI * 2) / 6)}%`,
                    left: `${50 + 38 * Math.cos((i * Math.PI * 2) / 6)}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.7, 1, 0.7],
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.3,
                    repeat: Infinity,
                  }}
                >
                  {['🧑', '👩', '👨', '🧑‍🎓', '👩‍💼', '🧓'][i]}
                </motion.div>
              ))}

              {/* Connection lines */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
                {[0, 1, 2, 3, 4, 5].map((i) => {
                  const x = 200 + 152 * Math.cos((i * Math.PI * 2) / 6);
                  const y = 200 + 152 * Math.sin((i * Math.PI * 2) / 6);
                  return (
                    <motion.line
                      key={i}
                      x1="200"
                      y1="200"
                      x2={x}
                      y2={y}
                      stroke="rgba(108,92,231,0.2)"
                      strokeWidth="1"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                    />
                  );
                })}
              </svg>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Three things most solutions <span className="gradient-text">don't do</span>
          </h2>
          <p className="text-[#a0a0b8] text-lg max-w-2xl mx-auto">
            This system integrates intelligence, coordination, and execution to
            create lasting social change.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <Zap className="w-8 h-8" />,
              title: 'Detect Early',
              description:
                'AI-powered loneliness scoring identifies isolation before it deepens. Data-driven, not guesswork.',
              color: '#fdcb6e',
              gradient: 'from-[#fdcb6e]/20 to-transparent',
            },
            {
              icon: <MapPin className="w-8 h-8" />,
              title: 'Reduce Isolation',
              description:
                'Live loneliness map shows you\'re not alone. Anonymised clusters prove others nearby feel the same.',
              color: '#a29bfe',
              gradient: 'from-[#a29bfe]/20 to-transparent',
            },
            {
              icon: <Users className="w-8 h-8" />,
              title: 'Drive Change',
              description:
                'Tailored action plans with progressive social exposure. Real activities, real people, real connection.',
              color: '#00b894',
              gradient: 'from-[#00b894]/20 to-transparent',
            },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 * i }}
              className="card p-8 relative overflow-hidden group"
            >
              <div
                className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${feature.gradient}`}
                style={{ backgroundColor: feature.color }}
              />
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                style={{
                  backgroundColor: `${feature.color}15`,
                  color: feature.color,
                }}
              >
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-[#a0a0b8] leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            From loneliness to <span className="gradient-text-warm">connection</span>
          </h2>
          <p className="text-[#a0a0b8] text-lg max-w-2xl mx-auto">
            A clear journey from assessment to action, powered by AI every step
            of the way.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            {
              step: '01',
              title: 'Assess',
              desc: 'Quick loneliness assessment with AI-powered scoring',
              icon: '📋',
            },
            {
              step: '02',
              title: 'Discover',
              desc: 'See others near you on the shared loneliness map',
              icon: '🗺️',
            },
            {
              step: '03',
              title: 'Plan',
              desc: 'Get a tailored action plan built for your situation',
              icon: '🎯',
            },
            {
              step: '04',
              title: 'Connect',
              desc: 'Join real activities with people who understand',
              icon: '🤝',
            },
          ].map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 * i }}
              className="relative"
            >
              <div className="card p-6 text-center">
                <div className="text-3xl mb-4">{step.icon}</div>
                <div className="text-xs font-mono text-[#6c5ce7] mb-2">
                  STEP {step.step}
                </div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-[#a0a0b8]">{step.desc}</p>
              </div>
              {i < 3 && (
                <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-[#6c5ce7] z-10">
                  <ArrowRight className="w-5 h-5" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 max-w-4xl mx-auto px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="card p-12 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10" style={{ background: 'var(--gradient-primary)' }} />
          <div className="relative z-10">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Ready to make a <span className="gradient-text">difference</span>?
            </h2>
            <p className="text-[#a0a0b8] text-lg mb-8 max-w-xl mx-auto">
              This system applies recommendation principles to real-world human
              interaction, transforming how people discover and participate in
              social activities.
            </p>
            <button
              onClick={() => setPhase('onboarding')}
              className="btn-primary text-lg px-10 py-4 inline-flex items-center gap-3"
            >
              Begin Your Assessment
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#2a2a45] py-8 px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-sm text-[#6a6a85]">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-[#fd79a8]" />
            <span>Doqourum — AI Products That Matter</span>
          </div>
          <div>A social coordination layer for human connection</div>
        </div>
      </footer>
    </div>
  );
}
