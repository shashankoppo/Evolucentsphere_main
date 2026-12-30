import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Cpu, Headset, BrainCircuit, Compass } from 'lucide-react';

const divisions = [
  {
    icon: Cpu,
    name: 'ELSxTech',
    tagline: 'Intelligence-First Engineering',
    description: 'Custom software, AI/ML, cloud-native architecture, and zero-trust cybersecurity engineered to enterprise scale.',
    stats: [
      { value: '100+', label: 'Deployments' },
      { value: '99.9%', label: 'SLA Target' },
    ],
    href: '/it-services',
  },
  {
    icon: Headset,
    name: 'ELSxBPO',
    tagline: 'Process Automation at Scale',
    description: 'RPA, document AI, and 24/7 workflow orchestration. Turn operational costs into strategic advantage.',
    stats: [
      { value: '68%', label: 'Cost Reduction' },
    ],
    href: '/bpo-services',
  },
  {
    icon: BrainCircuit,
    name: 'ELSxKPO',
    tagline: 'Decision Intelligence',
    description: 'Predictive analytics, market research, and financial modeling that transforms data into decisions.',
    stats: [
      { value: '92%', label: 'Forecast Accuracy' },
    ],
    href: '/kpo-services',
  },
  {
    icon: Compass,
    name: 'ELSxConsultancy',
    tagline: 'Strategic Transformation',
    description: 'ESG frameworks, Lean Six Sigma, M&A advisory, and digital transformation roadmaps for C-suite-level systemic change.',
    stats: [
      { value: '340+', label: 'Projects' },
      { value: '18', label: 'Industries' },
    ],
    href: '/consultancy',
  },
];

export default function Divisions() {
  return (
    <section className="section-padding bg-bg">
      <div className="container-main">
        <div className="text-center mb-12 lg:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-label"
          >
            The Platform
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl lg:text-4xl font-bold text-ink mb-4"
          >
            Four divisions. One integrated platform.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-ink-secondary text-lg max-w-2xl mx-auto"
          >
            Each division is a category leader in its own right — engineered to
            run better together, on a shared intelligence core.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {divisions.map((div, i) => (
            <motion.div
              key={div.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <Link
                to={div.href}
                className="group card relative overflow-hidden p-8 h-full flex flex-col gap-5"
                aria-label={`${div.name} — ${div.tagline}`}
              >
                <div
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  aria-hidden="true"
                />
                <div className="flex items-start justify-between">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-50 text-brand-500 dark:text-brand-300">
                    <div.icon className="w-6 h-6" />
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-ink-muted opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300" />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-ink tracking-tight">{div.name}</h3>
                  <p className="text-sm font-semibold text-brand-500 dark:text-brand-300 mt-0.5">{div.tagline}</p>
                  <p className="text-sm text-ink-secondary leading-relaxed mt-3">{div.description}</p>
                </div>

                <div className="mt-auto flex gap-8 pt-4 border-t border-border">
                  {div.stats.map((s) => (
                    <div key={s.label}>
                      <div className="text-2xl font-bold text-ink tracking-tight tabular-nums">{s.value}</div>
                      <div className="text-xs text-ink-muted font-medium mt-0.5">{s.label}</div>
                    </div>
                  ))}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
