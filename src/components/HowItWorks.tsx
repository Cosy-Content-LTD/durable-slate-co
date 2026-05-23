import { motion } from "framer-motion";
import { MessageSquare, FileText, CheckCircle2 } from "lucide-react";
const steps = [
  {
    icon: MessageSquare,
    title: "1. Request a Quote",
    desc: "Call us or fill out our form. We respond quickly with a free, no-obligation roofing assessment.",
  },
  {
    icon: FileText,
    title: "2. Detailed Survey",
    desc: "Our certified roofers conduct a thorough inspection and provide a clear, itemised fixed-price quote.",
  },
  {
    icon: CheckCircle2,
    title: "3. Expert Execution",
    desc: "Work completed to the highest standard, on schedule, with a full clean-up and sign-off guarantee.",
  },
];

const HowItWorks = () => {
  return (
    <section
      className="py-32 bg-center bg-cover bg-no-repeat relative"
      style={{ backgroundImage: `url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80')` }}
    >
      <div className="absolute inset-0 bg-[#0F172A]/88" />
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-block bg-[#FBDF24] px-4 py-1 text-xs font-black uppercase tracking-widest text-[#0F172A] mb-6">
            Our Process
          </div>
          <h2 className="text-4xl sm:text-6xl font-black text-white uppercase tracking-tight">How It Works</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative flex flex-col items-start bg-white/5 border border-white/10 p-10 hover:bg-[#2563EB]/40 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-[#FBDF24] flex items-center justify-center mb-6">
                <step.icon className="w-8 h-8 text-[#0F172A]" />
              </div>
              <div className="text-6xl font-black text-white/5 absolute top-6 right-8 leading-none">{i + 1}</div>
              <h3 className="text-xl font-black text-white mb-4 uppercase tracking-wide">{step.title}</h3>
              <p className="text-white/70 leading-relaxed font-medium">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;