import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Building2 } from 'lucide-react';

const stats = [
  { value: '₹2,400Cr+', label: 'Daily Settlement Volume' },
  { value: '<2ms', label: 'Fraud Telemetry' },
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '340+', label: 'Enterprises Globally' },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[var(--color-bg)]">
      {/* Ambient enterprise backdrop */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(15,90,213,0.14),transparent)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(50,122,239,0.22),transparent)]" />
        <div className="absolute top-24 right-[8%] w-96 h-96 rounded-full blur-3xl bg-brand-200/30 dark:bg-brand-500/10" />
        <div className="absolute bottom-0 left-[4%] w-80 h-80 rounded-full blur-3xl bg-brand-100/40 dark:bg-brand-400/5" />
        <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,black,transparent)] opacity-60" />
      </div>

      <div className="container-main relative z-10 pt-24 lg:pt-32 pb-16">
        <div className="max-w-3xl">
          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-brand-50 border border-brand-200/60 rounded-full text-xs font-semibold text-brand-600 dark:text-brand-300">
              <Building2 className="w-3.5 h-3.5" />
              EvolucentSphere Ecosystem · Flagship Division
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-ink mb-6 leading-[1.08]"
          >
            Enterprise transformation at the{' '}
            <span className="gradient-text">highest standard.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-lg sm:text-xl text-ink-secondary max-w-2xl mb-8 leading-relaxed"
          >
            Integrated technology, intelligence, and infrastructure through four
            world-class divisions — built for institutions that cannot afford to
            compromise on precision or scale.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-3 mb-10"
          >
            <Link to="/contact" className="btn-primary">
              Start the Conversation
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/services" className="btn-secondary">
              Explore the Platform
            </Link>
          </motion.div>

          {/* Compliance line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center gap-2 mb-12 text-xs text-ink-muted font-medium"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            PCI-DSS compliant processing · SOC 2 Type II-aligned · RBI Cyber Framework
          </motion.div>

          {/* Stats */}
          <motion.dl
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-border"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <dt className="order-2 text-xs text-ink-muted font-medium">{stat.label}</dt>
                <dd className="order-1 text-2xl lg:text-[1.7rem] font-bold text-ink tracking-tight tabular-nums">
                  {stat.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
