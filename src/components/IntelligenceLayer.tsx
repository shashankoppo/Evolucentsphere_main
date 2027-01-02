import { motion } from 'framer-motion';
import { TrendingUp, Radar, Network, ShieldCheck } from 'lucide-react';

const capabilities = [
  {
    icon: TrendingUp,
    title: 'Predictive Business Intelligence',
    description: 'Forecast market shifts 14–90 days ahead with 92%+ accuracy.',
  },
  {
    icon: Radar,
    title: 'Real-Time Anomaly Detection',
    description: 'Catch fraud, outages, and supply-chain risks in under 200ms.',
  },
  {
    icon: Network,
    title: 'Multi-System Orchestration',
    description: 'Unify 340+ enterprise data streams into one intelligence layer.',
  },
  {
    icon: ShieldCheck,
    title: 'Action Gateway Safety Rail',
    description: 'Every AI action is risk-tiered, HMAC-signed, and fully audited.',
  },
];

const layerStats = [
  { value: '14–90d', label: 'Forecast Horizon' },
  { value: '94.2%', label: 'Model Accuracy' },
  { value: '<200ms', label: 'Response' },
];

export default function IntelligenceLayer() {
  return (
    <section className="section-padding bg-bg relative overflow-hidden">
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_20%_30%,rgba(15,90,213,0.07),transparent)] dark:bg-[radial-gradient(ellipse_50%_40%_at_20%_30%,rgba(50,122,239,0.1),transparent)]"
        aria-hidden="true"
      />
      <div className="container-main relative">
        <div className="text-center mb-12 lg:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-label"
          >
            Intelligence Layer
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl lg:text-4xl font-bold text-ink mb-4"
          >
            AI that doesn't just analyze — it acts.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-ink-secondary text-lg max-w-2xl mx-auto"
          >
            Every ELSxGlobal division runs on a shared intelligence core that
            learns, predicts, and executes — with the Action Gateway ensuring
            every decision is safe, auditable, and reversible.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className="card p-6"
            >
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-brand-50 text-brand-500 dark:text-brand-300 mb-4">
                <cap.icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-ink mb-2">{cap.title}</h3>
              <p className="text-sm text-ink-secondary leading-relaxed">{cap.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-10 lg:gap-16 pt-8 border-t border-border"
        >
          {layerStats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-2xl lg:text-3xl font-bold text-ink tracking-tight tabular-nums">{s.value}</div>
              <div className="text-xs text-ink-muted font-medium uppercase tracking-wide mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
