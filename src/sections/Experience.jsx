import { motion } from "framer-motion";
import { education } from "../data";
import { GraduationCap, MapPin } from "lucide-react";

export const Experience = () => {
  return (
    <section id="experience" className="min-h-screen py-20 bg-slate-950 px-6">
       <div className="container mx-auto">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Educational <span className="text-blue-500">Background</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-slate-800" />

          <div className="space-y-12">
            {education.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className={`relative flex items-center justify-between md:odd:flex-row-reverse group`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-[-4px] md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-slate-950 z-10 group-hover:scale-150 transition-transform duration-300" />

                {/* Content */}
                <div className="w-full md:w-[45%] pl-8 md:pl-0 ">
                  <div className="glass p-6 rounded-xl border border-white/5 hover:border-blue-500/30 transition-all duration-300 relative group-hover:-translate-y-2">
                     <span className="absolute -top-3 right-4 px-3 py-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full text-xs font-medium text-white shadow-lg">
                       {edu.period}
                     </span>
                     
                     <h3 className="text-xl font-bold flex items-center gap-2 text-white/90">
                       <GraduationCap size={20} className="text-blue-400" />
                       {edu.institution}
                     </h3>
                     <p className="text-blue-400 font-medium mb-1">{edu.degree}</p>
                     
                     <div className="flex items-center gap-4 text-sm text-slate-400 mt-2">
                        <span className="flex items-center gap-1">
                            <MapPin size={14} /> {edu.location}
                        </span>
                        <span className="w-1 h-1 bg-slate-600 rounded-full" />
                        <span className="text-slate-300 font-medium">{edu.score}</span>
                     </div>
                  </div>
                </div>
                
                <div className="hidden md:block w-[45%]" /> 
              </motion.div>
            ))}
          </div>
        </div>
       </div>
    </section>
  );
};
