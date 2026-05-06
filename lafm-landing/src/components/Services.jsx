import { motion } from 'framer-motion';
import { Database, Server, Code, ShieldCheck } from 'lucide-react';

const services = [
  { title: 'DB Management', desc: 'Expertos en Informix y PostgreSQL.', icon: <Database /> },
  { title: 'SaaS Architecture', desc: 'Sistemas escalables en la nube.', icon: <Server /> },
  { title: 'Fullstack Dev', desc: 'React, PHP y microservicios.', icon: <Code /> },
  { title: 'ISO Compliance', desc: 'Gestión documental y procesos.', icon: <ShieldCheck /> }
];

const Services = () => (
  <section className="py-24 px-10 relative z-10 bg-black/30">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
      {services.map((s, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="glass-card p-8 rounded-xl"
        >
          <div className="text-lafm-blue mb-4">{s.icon}</div>
          <h3 className="text-lg font-bold mb-2 tracking-tight">{s.title}</h3>
          <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Services;