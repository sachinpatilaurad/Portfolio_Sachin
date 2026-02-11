import { motion } from "framer-motion";
import { skills } from "../data";

export const Skills = () => {
  return (
    <section id="skills" className="min-h-screen py-20 bg-slate-950 relative overflow-hidden">
      
      {/* Background Gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Technical <span className="text-purple-500">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Languages */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-center text-blue-400 mb-6">Languages</h3>
            <div className="space-y-4">
              {skills.languages.map((skill, index) => (
                <SkillCard key={index} skill={skill} index={index} color="blue" />
              ))}
            </div>
          </div>

          {/* Frameworks & Databases */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-center text-purple-400 mb-6">Frameworks & Databases</h3>
            <div className="space-y-4">
              {skills.frameworks.map((skill, index) => (
                <SkillCard key={index} skill={skill} index={index} color="purple" />
              ))}
            </div>
          </div>

          {/* Coursework */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-center text-green-400 mb-6">Coursework</h3>
            <div className="space-y-4">
              {skills.coursework.map((skill, index) => (
                <SkillCard key={index} skill={skill} index={index} color="green" />
              ))}
            </div>
          </div>

          {/* Tools */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-center text-cyan-400 mb-6">Software & Tools</h3>
            <div className="space-y-4">
              {skills.tools.map((skill, index) => (
                <SkillCard key={index} skill={skill} index={index} color="cyan" />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

const SkillCard = ({ skill, index, color }) => {
  const Icon = skill.icon;
  const borderColors = {
    blue: "hover:border-blue-500/50 hover:shadow-blue-500/20",
    purple: "hover:border-purple-500/50 hover:shadow-purple-500/20",
    green: "hover:border-green-500/50 hover:shadow-green-500/20",
    cyan: "hover:border-cyan-500/50 hover:shadow-cyan-500/20",
  };
  
  const bgColors = {
     blue: "bg-blue-500/10",
     purple: "bg-purple-500/10",
     green: "bg-green-500/10",
     cyan: "bg-cyan-500/10",
  };

  const textColors = {
    blue: "text-blue-400",
    purple: "text-purple-400",
    green: "text-green-400",
    cyan: "text-cyan-400",
  };

  const progressColors = {
    blue: "bg-blue-500",
    purple: "bg-purple-500",
    green: "bg-green-500",
    cyan: "bg-cyan-500",
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      className={`p-4 rounded-xl glass border border-white/5 transition-all duration-300 flex items-center gap-4 group cursor-pointer ${borderColors[color]}`}
    >
      <div className={`p-3 rounded-lg ${bgColors[color]} group-hover:scale-110 transition-transform`}>
        <Icon size={20} className={textColors[color]} />
      </div>
      <div className="flex-1">
        <div className="flex justify-between mb-2">
          <h4 className="font-medium text-slate-200">{skill.name}</h4>
          <span className="text-xs text-slate-500">{skill.level}%</span>
        </div>
        <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={`h-full rounded-full ${progressColors[color]}`}
          />
        </div>
      </div>
    </motion.div>
  );
};
