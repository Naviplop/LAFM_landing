import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { 
  Database, Server, ShieldCheck, ChevronRight, Cpu, 
  Layers, Activity, Code2, Rocket, Send, Mail, Phone, MapPin, CheckCircle2 
} from 'lucide-react';
import Logo from './components/Logo';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  
  const fadeInUp = {
    initial: { opacity: 0, y: 40, filter: "blur(10px)" },
    whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const handleMouseMove = (e) => {
    const cards = document.getElementsByClassName("glass-panel");
    for (const card of cards) {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    }
  };

  return (
    <div onMouseMove={handleMouseMove} className="relative min-h-screen bg-[#020813] text-white selection:bg-[#4df0ff] selection:text-black font-sans overflow-x-hidden">
      
      {/* Barra de Progreso Global */}
      <motion.div className="fixed top-0 left-0 right-0 h-[2px] bg-[#4df0ff] z-[60] origin-left" style={{ scaleX }} />

      <Navbar />

      {/* Capa de Ruido Global (Persistente en todo el sitio) */}
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] mix-blend-overlay pointer-events-none z-50"></div>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        <CircularText opacity="opacity-[0.03]" size="w-[1200px]" speed={60} />
        <div className="absolute inset-0 bg-gradient-radial from-[#4df0ff]/5 to-transparent opacity-30"></div>
        
        <div className="container max-w-7xl flex flex-col lg:flex-row items-center justify-between gap-16 z-10">
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, type: "spring" }}
            className="flex-1 text-center lg:text-left"
          >
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#4df0ff]/20 bg-[#4df0ff]/5 text-[10px] font-mono text-[#4df0ff] mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4df0ff] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4df0ff]"></span>
              </span>
              CORE_SYSTEM // v2.0.26
            </motion.div>

            <h1 className="text-7xl md:text-[120px] font-black leading-[0.8] tracking-tighter mb-6 bg-gradient-to-b from-white via-white to-slate-600 bg-clip-text text-transparent">
              LAFM<span className="text-[#4df0ff]">.</span>
            </h1>
            <p className="text-[#4df0ff] font-mono text-xs tracking-[0.6em] uppercase mb-10 opacity-70">Infrastructure Excellence</p>
            
            <h2 className="text-2xl md:text-4xl font-light mb-12 text-slate-400 max-w-2xl leading-tight">
              Ingeniería de software <span className="text-white font-medium italic">High-Performance</span> para arquitecturas globales.
            </h2>

            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
              <button className="group relative px-8 py-4 bg-[#4df0ff] text-black font-black uppercase tracking-tighter overflow-hidden transition-all hover:pr-12">
                <span className="relative z-10">Iniciar Despliegue</span>
                <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all" size={20} />
              </button>
            </div>
          </motion.div>

          <div className="flex-1 relative">
             <Logo className="w-full max-w-[500px] mx-auto filter drop-shadow-[0_0_50px_rgba(77,240,255,0.2)]" />
          </div>
        </div>
      </section>

      {/* METRICS SECTION */}
      <section className="py-20 bg-[#4df0ff]/5 border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#4df0ff]/5 to-transparent animate-pulse"></div>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 relative z-10">
          {[
            { label: 'Uptime Global', val: '99.99%' },
            { label: 'Latencia Media', val: '< 40ms' },
            { label: 'Despliegues', val: '250+' },
            { label: 'Seguridad', val: 'ISO/IEC' }
          ].map((m, i) => (
            <motion.div key={i} {...fadeInUp} transition={{ delay: i * 0.1 }} className="text-center md:text-left">
              <span className="block text-[#4df0ff] font-mono text-[10px] uppercase tracking-widest mb-2 opacity-50">{m.label}</span>
              <span className="text-3xl md:text-5xl font-black tracking-tighter text-glow">{m.val}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-40 px-6 relative overflow-hidden">
        {/* Fondo decorativo similar al principal */}
        <CircularText opacity="opacity-[0.02]" size="w-[800px]" speed={80} reverse={true} />
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-[#4df0ff]/5 blur-[120px] rounded-full"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <motion.div {...fadeInUp} className="max-w-2xl text-left">
              <h3 className="text-[#4df0ff] font-mono text-xs tracking-widest mb-4 uppercase italic">// Capabilities</h3>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">SOLUCIONES DE <br/>ALTO IMPACTO.</h2>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.div key={i} {...fadeInUp} className="glass-panel p-12 group hover:-translate-y-2 transition-all">
                <div className="h-1 w-0 bg-[#4df0ff] absolute top-0 left-0 group-hover:w-full transition-all duration-700" />
                <div className="text-[#4df0ff] mb-10 opacity-50 group-hover:opacity-100 transition-all">{s.icon}</div>
                <h3 className="text-2xl font-bold mb-4 tracking-tight">{s.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm group-hover:text-slate-300 transition-colors">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DEVOPS SECTION */}
      <section id="devops" className="py-40 px-6 bg-[#050c1a]/30 relative overflow-hidden">
        {/* Efecto de líneas de red en el fondo */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#4df0ff_1px,transparent_1px),linear-gradient(to_bottom,#4df0ff_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#020813] to-transparent"></div>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-24 relative z-10">
          <div className="flex-1">
            <motion.div {...fadeInUp}>
              <h2 className="text-6xl font-black mb-8 italic">PIPELINE <br/><span className="text-[#4df0ff] not-italic underline decoration-1">INTELLIGENCE</span></h2>
              <p className="text-slate-400 text-lg mb-12">Nuestra arquitectura DevOps no solo automatiza, sino que predice fallos mediante Infrastructure as Code.</p>
              <div className="space-y-6">
                {['Integración Continua', 'Despliegue Multi-Cloud', 'Observabilidad'].map((text, i) => (
                  <div key={i} className="flex items-center gap-4 group cursor-default">
                    <div className="w-10 h-[1px] bg-[#4df0ff] group-hover:w-16 transition-all" />
                    <span className="font-mono text-xs uppercase tracking-widest">{text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div {...fadeInUp} className="flex-1 w-full p-1 bg-gradient-to-br from-[#4df0ff]/20 to-transparent rounded-3xl">
            <div className="bg-[#020813] rounded-[22px] p-8 font-mono text-[11px] overflow-hidden relative">
               <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
                  <span className="text-slate-500 uppercase tracking-widest text-[9px]">Terminal // Status: Active</span>
                  <Activity size={14} className="text-[#4df0ff] animate-pulse" />
               </div>
               <div className="space-y-3">
                  <p className="text-green-500">✔ Cluster Initialized...</p>
                  <p className="text-[#4df0ff] animate-pulse underline italic">➜ Deploying Microservices...</p>
                  <div className="w-full bg-white/5 h-1 mt-4">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: '85%' }} transition={{ duration: 2, repeat: Infinity }} className="bg-[#4df0ff] h-full shadow-[0_0_15px_#4df0ff]" />
                  </div>
                  <div className="grid grid-cols-3 gap-2 mt-8">
                     {[1,2,3,4,5,6].map(i => (
                       <div key={i} className="h-12 bg-white/5 border border-white/5 rounded-md flex items-center justify-center group-hover:border-[#4df0ff]/30 transition-all">
                          <Rocket size={12} className="opacity-20" />
                       </div>
                     ))}
                  </div>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-40 px-6 relative overflow-hidden">
        {/* Fondo circular de contacto */}
        <CircularText opacity="opacity-[0.03]" size="w-[1000px]" speed={40} />
        <div className="absolute inset-0 bg-gradient-radial from-[#4df0ff]/5 to-transparent opacity-20"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 relative z-10">
          <motion.div {...fadeInUp} className="space-y-12">
            <div>
              <h3 className="text-[#4df0ff] font-mono text-xs tracking-[0.5em] uppercase mb-4">// Contact_Interface</h3>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none mb-8">INICIAMOS EL <br/><span className="text-[#4df0ff] italic">PROTOCOLO?</span></h2>
            </div>

            <div className="space-y-8">
              {[
                { icon: <Mail size={20} />, label: 'Canal Seguro', val: 'solutions@lafm.com' },
                { icon: <Phone size={20} />, label: 'Línea de Enlace', val: '+52 (000) 000-0000' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-6 group">
                  <div className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center bg-white/5 group-hover:border-[#4df0ff]/50 transition-all">
                    <span className="text-[#4df0ff]">{item.icon}</span>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500">{item.label}</p>
                    <p className="text-lg font-bold group-hover:text-[#4df0ff] transition-colors">{item.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...fadeInUp} className="relative">
            <div className="glass-panel p-8 md:p-12 border-[#4df0ff]/20">
              <div className="flex justify-between items-center mb-10 border-b border-white/10 pb-6">
                <span className="text-[#4df0ff] font-mono text-[10px] uppercase tracking-widest flex items-center gap-2">
                  <CheckCircle2 size={12} /> Encrypted_Channel_Active
                </span>
              </div>

              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <input type="text" className="w-full bg-white/5 border border-white/10 p-4 font-mono text-[10px] focus:border-[#4df0ff] outline-none transition-all" placeholder="IDENTITY_NAME" />
                  <input type="email" className="w-full bg-white/5 border border-white/10 p-4 font-mono text-[10px] focus:border-[#4df0ff] outline-none transition-all" placeholder="RESPONSE_NODE" />
                </div>
                <textarea rows="4" className="w-full bg-white/5 border border-white/10 p-4 font-mono text-[10px] focus:border-[#4df0ff] outline-none resize-none transition-all" placeholder="PROJECT_BRIEF..."></textarea>
                <button className="w-full py-5 bg-[#4df0ff] text-black font-black uppercase tracking-[0.3em] text-[10px] hover:bg-white transition-all flex items-center justify-center gap-3 group">
                  ENVIAR_PAQUETE <Send size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 border-t border-white/5 flex flex-col items-center gap-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        <Logo className="w-16 grayscale opacity-30 hover:opacity-100 hover:grayscale-0 transition-all cursor-pointer z-10" />
        <p className="text-[10px] text-slate-700 uppercase font-mono tracking-widest z-10">
          ENGINEERED BY LAFM © 2026 // ALL RIGHTS RESERVED
        </p>
      </footer>
    </div>
  );
}

// Componente Dinámico para el Texto Circular de Fondo
const CircularText = ({ opacity = "opacity-[0.03]", size = "w-[1200px]", speed = 60, reverse = false }) => (
  <motion.div 
    className={`absolute inset-0 flex items-center justify-center ${opacity} pointer-events-none z-0`}
    animate={{ rotate: reverse ? -360 : 360 }}
    transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
  >
    <svg viewBox="0 0 500 500" className={`${size} h-auto`}>
      <path id="ringPath" d="M 250, 250 m -220, 0 a 220,220 0 1,1 440,0 a 220,220 0 1,1 -440,0" />
      <text fill="#4df0ff" className="text-[14px] font-black uppercase tracking-[25px]">
        <textPath href="#ringPath">LAFM • SOFTWARE SOLUTIONS • SCALABILITY • RELIABILITY •</textPath>
      </text>
    </svg>
  </motion.div>
);

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 px-10 py-6 flex justify-between items-center bg-[#020813]/80 backdrop-blur-xl border-b border-white/5">
    <div className="flex items-center gap-3 group cursor-pointer">
      <div className="w-8 h-8 bg-[#4df0ff] flex items-center justify-center text-black font-black text-lg group-hover:rotate-90 transition-transform duration-500">L</div>
      <span className="text-xl font-black tracking-tighter text-white">LAFM<span className="text-[#4df0ff]">.</span></span>
    </div>
    <div className="hidden lg:flex gap-12 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">
      <a href="#services" className="hover:text-[#4df0ff] transition-all">Servicios</a>
      <a href="#devops" className="hover:text-[#4df0ff] transition-all">DevOps</a>
      <a href="#contact" className="hover:text-[#4df0ff] transition-all border border-[#4df0ff]/30 px-4 py-1">Contacto_</a>
    </div>
  </nav>
);

const services = [
  { icon: <Code2 size={32} />, title: 'Full-Stack Engineering', desc: 'Desarrollo de aplicaciones robustas con React e infraestructura escalable.' },
  { icon: <Layers size={32} />, title: 'Scalable SaaS', desc: 'Sistemas multi-inquilino diseñados para cargas masivas de datos.' },
  { icon: <ShieldCheck size={32} />, title: 'Secure Infrastructure', desc: 'Protocolos de seguridad avanzada y cumplimiento normativo.' }
];