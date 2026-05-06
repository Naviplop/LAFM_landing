import { motion } from 'framer-motion';
import { ChevronRight, Database, Shield, Cpu } from 'lucide-react';
import CircularText from './CircularText';

const Hero = () => {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden px-6">
      <CircularText />
      
      <div className="container max-w-7xl flex flex-col lg:flex-row items-center justify-between gap-12 z-10">
        
        {/* LADO IZQUIERDO: BRANDING VISUAL */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative flex-1 flex justify-center lg:justify-start"
        >
          <div className="relative">
            {/* Aura de energía */}
            <motion.div 
              animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 bg-cyan-500/20 blur-[100px] rounded-full" 
            />
            
            {/* TU LOGO ORIGINAL */}
            <motion.img 
              src="/assets/core-logo.png" 
              alt="LAFM Core Infrastructure" 
              className="relative w-[320px] md:w-[450px] h-auto drop-shadow-[0_0_50px_rgba(77,240,255,0.3)]"
              whileHover={{ rotate: 5, scale: 1.02 }}
            />
          </div>
        </motion.div>

        {/* LADO DERECHO: CONTENIDO ESTRATÉGICO */}
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h1 className="text-white text-8xl md:text-9xl font-thin tracking-tighter mb-2">
              LAFM
            </h1>
            <h2 className="text-cyan-400 text-lg md:text-xl font-semibold tracking-[0.4em] uppercase mb-8">
              Software Solutions
            </h2>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-slate-400 text-lg font-light max-w-lg mb-10 leading-relaxed"
          >
            Especialistas en ingeniería de datos, desarrollo SaaS y optimización de infraestructura tecnológica. Transformamos complejidad en escalabilidad.
          </motion.p>

          {/* Mini features para dar credibilidad */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap justify-center lg:justify-start gap-6 mb-12"
          >
            <div className="flex items-center gap-2 text-slate-300 text-sm border-r border-slate-700 pr-6">
              <Database size={18} className="text-cyan-500" /> PostgreSQL / Informix
            </div>
            <div className="flex items-center gap-2 text-slate-300 text-sm border-r border-slate-700 pr-6">
              <Cpu size={18} className="text-cyan-500" /> Docker / FullStack
            </div>
            <div className="flex items-center gap-2 text-slate-300 text-sm">
              <Shield size={18} className="text-cyan-500" /> ISO 9001 Ready
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <button className="px-8 py-4 bg-cyan-500 text-black font-bold uppercase tracking-widest hover:bg-white transition-colors flex items-center justify-center gap-2 group">
              Iniciar Proyecto <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 border border-slate-700 text-white font-bold uppercase tracking-widest hover:bg-slate-800 transition-colors">
              Nuestra Stack
            </button>
          </motion.div>
        </div>
      </div>

      {/* Decoración de fondo (Partículas estáticas) */}
      <div className="absolute bottom-10 left-10 text-[10px] text-slate-800 font-mono hidden md:block">
        SYSTEM_INIT: SUCCESS // DB_CONN: ACTIVE // INFRA: SCALABLE
      </div>
    </section>
  );
};

export default Hero;