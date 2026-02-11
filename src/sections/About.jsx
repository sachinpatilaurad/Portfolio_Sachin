import { motion } from "framer-motion";
import { Code2, Globe, Cpu } from "lucide-react";

export const About = () => {
  const cards = [
    {
      icon: <Code2 size={32} className="text-blue-400" />,
      title: "Clean Code",
      description: "I write clean, maintainable, and scalable code following best practices and industry standards."
    },
    {
      icon: <Globe size={32} className="text-purple-400" />,
      title: "Scalable Systems",
      description: "Building robust applications that can handle high traffic and data loads efficiently."
    },
    {
      icon: <Cpu size={32} className="text-cyan-400" />,
      title: "Problem Solver",
      description: "Passionate about solving complex problems and delivering innovative solutions."
    }
  ];

  return (
    <section id="about" className="min-h-screen py-20 bg-slate-900 relative">
      <div className="container mx-auto px-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="text-blue-500">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
          <p className="mt-6 text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            I am a dedicated developer with a strong foundation in the MERN stack. 
            My journey invovles a continuous pursuit of knowledge and a drive to build impactful digital solutions. 
            I thrive in collaborative environments and enjoy turning ideas into reality.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-2xl glass border border-white/5 hover:border-blue-500/30 transition-all duration-300 group"
            >
              <div className="p-4 bg-slate-800/50 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{card.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
