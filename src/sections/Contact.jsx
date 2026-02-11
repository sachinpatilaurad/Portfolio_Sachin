import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin, Phone } from "lucide-react";

export const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate form submission
        console.log(formData);
        alert("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

  return (
    <section id="contact" className="min-h-screen py-20 bg-slate-900 relative">
      <div className="container mx-auto px-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Get In <span className="text-blue-500">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
          <p className="mt-6 text-slate-400 max-w-xl mx-auto">
            Have a project in mind or just want to say hi? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
            
            {/* Contact Info */}
            <div className="space-y-8">
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="flex items-center gap-4"
                >
                    <div className="p-4 bg-blue-500/10 rounded-full text-blue-400">
                        <Mail size={24} />
                    </div>
                    <div>
                        <h4 className="text-lg font-medium text-white">Email</h4>
                        <p className="text-slate-400">sachinaurad123@gmail.com</p>
                    </div>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex items-center gap-4"
                >
                    <div className="p-4 bg-purple-500/10 rounded-full text-purple-400">
                        <MapPin size={24} />
                    </div>
                    <div>
                        <h4 className="text-lg font-medium text-white">Location</h4>
                        <p className="text-slate-400">Bengaluru / India</p>
                    </div>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="flex items-center gap-4"
                >
                    <div className="p-4 bg-green-500/10 rounded-full text-green-400">
                        <Phone size={24} />
                    </div>
                    <div>
                        <h4 className="text-lg font-medium text-white">Phone</h4>
                        <p className="text-slate-400">+91 7411325302</p>
                    </div>
                </motion.div>
            </div>

            {/* Form */}
            <motion.form 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                onSubmit={handleSubmit}
                className="space-y-6"
            >
                <div>
                    <input 
                        type="text" 
                        name="name"
                        placeholder="Your Name" 
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full p-4 bg-slate-800/50 rounded-xl border border-white/5 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all text-white placeholder:text-slate-500"
                        required 
                    />
                </div>
                <div>
                    <input 
                        type="email" 
                        name="email"
                        placeholder="Your Email" 
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full p-4 bg-slate-800/50 rounded-xl border border-white/5 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all text-white placeholder:text-slate-500"
                        required 
                    />
                </div>
                <div>
                    <textarea 
                        name="message"
                        placeholder="Your Message" 
                        rows="4" 
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full p-4 bg-slate-800/50 rounded-xl border border-white/5 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all text-white placeholder:text-slate-500 resize-none"
                        required
                    ></textarea>
                </div>
                <button 
                    type="submit"
                    className="w-full p-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl font-bold text-white shadow-lg hover:shadow-blue-500/25 transform hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                >
                    Send Message <Send size={20} />
                </button>
            </motion.form>

        </div>
      </div>
    </section>
  );
};
