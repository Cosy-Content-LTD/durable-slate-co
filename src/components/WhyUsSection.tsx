import { ShieldCheck, Clock, CreditCard, Award } from "lucide-react";
import { motion } from "framer-motion";
const features = [
  {
    icon: ShieldCheck,
    title: "Fully Insured & Certified",
    desc: "Every project is backed by full insurance coverage and our team holds the highest professional certifications in the industry.",
  },
  {
    icon: Award,
    title: "10+ Years of Expertise",
    desc: "A decade of delivering exceptional roofing solutions across Greater London. Our track record speaks for itself.",
  },
  {
    icon: Clock,
    title: "On-Time, Every Time",
    desc: "We respect your schedule. Projects are completed on deadline with zero compromise on quality or safety standards.",
  },
  {
    icon: CreditCard,
    title: "Transparent Pricing",
    desc: "No hidden fees, no surprises. You receive a detailed, fixed quote before any work begins on your property.",
  },
];

const WhyUsSection = () => {
  return (
    <section className="py-24 bg-[#1E3A8A] relative overflow-hidden">
      {/* Bold background texture */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px' }} />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-block bg-[#FBDF24] px-4 py-1 text-xs font-black uppercase tracking-widest text-[#0F172A] mb-6">
            Why Choose Us
          </div>
          <h2 className="text-4xl sm:text-6xl font-black text-white uppercase tracking-tight leading-tight mb-6">
            The Durable Slate Difference
          </h2>
          <p className="text-white/70 text-lg font-medium leading-relaxed">The trusted roofing partner for homeowners and property managers across Westminster and Greater London for over a decade.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-0">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-8 border border-white/10 hover:bg-[#2563EB]/30 transition-all duration-300 flex flex-col items-start"
            >
              <div className="w-14 h-14 bg-[#FBDF24] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <f.icon className="w-7 h-7 text-[#0F172A]" />
              </div>
              <h3 className="text-lg font-black text-white mb-3 uppercase tracking-wide">{f.title}</h3>
              <p className="text-sm text-white/60 leading-relaxed font-medium">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;