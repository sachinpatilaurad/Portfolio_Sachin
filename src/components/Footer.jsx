import { Github, Linkedin, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-slate-950 py-12 border-t border-white/5 relative overflow-hidden">
      
      {/* Background Gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-8 items-center">
        
        <div>
          <h2 className="text-2xl font-bold mb-2">
            <span className="text-blue-500">Let's Connect</span>
          </h2>
          <p className="text-slate-400 max-w-sm">
            Building digital experiences that matter. Always open for new opportunities and collaborations.
          </p>
        </div>

        <div className="flex gap-6 md:justify-end">
          <a href="https://github.com/sachinpatilaurad" className="p-3 glass rounded-full hover:bg-white/10 hover:text-blue-400 transition-all group">
            <Github className="group-hover:scale-110 transition-transform" />
          </a>
          <a href="https://www.linkedin.com/in/sachin-patil-035832260/" className="p-3 glass rounded-full hover:bg-white/10 hover:text-blue-400 transition-all group">
            <Linkedin className="group-hover:scale-110 transition-transform" />
          </a>
          <a href="mailto:example@email.com" className="p-3 glass rounded-full hover:bg-white/10 hover:text-blue-400 transition-all group">
            <Mail className="group-hover:scale-110 transition-transform" />
          </a>
        </div>
      </div>

      <div className="text-center mt-12 text-slate-600 text-sm">
        © {new Date().getFullYear()} Modern Portfolio. Built with React & Tailwind.
      </div>
    </footer>
  );
};
