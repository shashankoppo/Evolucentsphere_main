import { motion } from 'framer-motion';
import { Cloud, HardDrive, BrainCircuit, Globe2, Database, Fingerprint } from 'lucide-react';

const vaultProducts = [
  { icon: Cloud, name: 'VaultWorkers', description: 'Edge compute in <5ms' },
  { icon: HardDrive, name: 'VaultR2', description: 'Zero-egress S3 · 11-nines durability' },
  { icon: BrainCircuit, name: 'VaultAI', description: '15+ AI providers · 60% cost reduction' },
  { icon: Globe2, name: 'VaultDNS', description: '<11ms anycast · DNSSEC · 100% SLA' },
  { icon: Database, name: 'VaultD1', description: 'Serverless SQLite at the global edge' },
  { icon: Fingerprint, name: 'Zero Trust', description: 'Identity-aware access · replace VPN' },
];

export default function VaultHostSection() {
  return (
    <section className="section-padding surface relative overflow-hidden">
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_20%,rgba(15,90,213,0.08),transparent)] dark:bg-[radial-gradient(ellipse_60%_50%_at_80%_20%,rgba(50,122,239,0.12),transparent)]"
        aria-hidden="true"
      />
      <div className="container-main relative">
        <div className="max-w-2xl mb-12 lg:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-label"
          >
            VaultHost — Cloud &amp; Edge
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl lg:text-4xl font-bold text-ink mb-4"
          >
            The infrastructure that never sleeps.
          </motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {vaultProducts.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.45 }}
              className="card-flat p-6 flex items-start gap-4"
            >
              <div className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-brand-50 text-brand-500 dark:text-brand-300">
                <p.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-ink">{p.name}</h3>
                <p className="text-sm text-ink-secondary mt-1">{p.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
