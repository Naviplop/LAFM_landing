import { motion } from 'framer-motion';

const Navbar = () => (
  <motion.nav 
    initial={{ y: -100 }}
    animate={{ y: 0 }}
    className="fixed top-0 w-full z-50 px-10 py-6 flex justify-between items-center bg-lafm-dark/50 backdrop-blur-md border-b border-white/5"
  >
    <div className="text-lafm-blue font-bold text-2xl tracking-tighter">LAFM<span className="text-white">.</span></div>
    <div className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest text-slate-400">
      <a href="#" className="hover:text-lafm-blue transition-colors">Infraestructura</a>
      <a href="#" className="hover:text-lafm-blue transition-colors">SaaS</a>
      <a href="#" className="hover:text-lafm-blue transition-colors">DB Admin</a>
      <button className="text-lafm-blue border border-lafm-blue/30 px-4 py-1 hover:bg-lafm-blue/10 transition-all">Contacto</button>
    </div>
  </motion.nav>
);

export default Navbar;