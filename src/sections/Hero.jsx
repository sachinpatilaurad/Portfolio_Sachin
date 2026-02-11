import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import sachinPhoto from "../assets/sachinPhoto.webp";

export const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      
      {/* Background Elements */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] -z-10 animate-blob" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] -z-10 animate-blob animation-delay-2000" />
      
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div className="text-left space-y-6">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-blue-400 font-medium text-lg"
          >
            Hello, I'm
          </motion.h2>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold font-sans"
          >
            Sachin <span className="text-slate-400">Patil</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Computer Science and Engineering Student
            </h3>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-slate-400 text-lg max-w-lg leading-relaxed"
          >
            I build accessible, pixel-perfect, and performant web experiences. 
            Passionate about creating scalable software with modern technologies.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex gap-4 pt-4"
          >
            <a 
              href="#projects"
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-all hover:scale-105 flex items-center gap-2 shadow-lg shadow-blue-500/25"
            >
              View Projects <ArrowRight size={20} />
            </a>
            <a 
              href="/resume.pdf"
              className="px-8 py-3 border border-white/10 hover:bg-white/5 text-white rounded-full font-medium transition-all hover:scale-105 flex items-center gap-2 backdrop-blur-sm"
            >
              Download Resume <Download size={20} />
            </a>
          </motion.div>
        </div>

        {/* Right Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative hidden md:block"
        >
          <div className="relative w-80 h-80 mx-auto">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full blur-2xl opacity-20 animate-pulse" />
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl bg-slate-800/50 backdrop-blur-sm flex items-center justify-center"
            >
              {/* Placeholder for Profile Image */}
               <img 
                src={sachinPhoto} 
                alt="Sachin Patil" 
                className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
              /> 
            </motion.div>
            
            {/* Floating Badges */}
            {/* <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -right-8 top-10 p-4 rounded-xl glass border border-white/10 text-center"
            >
            </motion.div> */}
            
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -left-8 bottom-20 p-4 rounded-xl glass border border-white/10 flex items-center gap-3"
            >
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium">Open to Work</span>
            </motion.div>
            
          </div>
        </motion.div>
      </div>
    </section>
  );
};
