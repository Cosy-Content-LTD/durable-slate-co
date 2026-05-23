import { Star } from "lucide-react";
import { motion } from "framer-motion";
const reviews = [
  {
    name: "Thomas H.",
    location: "Westminster, SW1",
    text: "Durable Slate Co replaced our entire roof with exceptional professionalism. The crew was respectful, punctual, and the quality of work is outstanding. Highly recommend.",
  },
  {
    name: "Patricia W.",
    location: "City of Westminster",
    text: "After storm damage, they responded within hours and made our home watertight immediately. Transparent pricing and no hidden costs — exactly what you need in a crisis.",
  },
  {
    name: "Michael B.",
    location: "Millbank, London",
    text: "Used Durable Slate Co for ongoing maintenance and a full re-slate. Superb workmanship and genuine peace of mind knowing certified professionals handled everything.",
  },
];

const ReviewsSection = () => {
  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6">
          <div>
            <div className="inline-block bg-[#2563EB] px-4 py-1 text-xs font-black uppercase tracking-widest text-white mb-6">
              Testimonials
            </div>
            <h2 className="text-4xl sm:text-6xl font-black text-[#0F172A] uppercase tracking-tight leading-tight">Client Reviews</h2>
          </div>
          <div className="flex items-center gap-2 bg-[#0F172A] px-6 py-3">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#FBDF24] text-[#FBDF24]" />
              ))}
            </div>
            <span className="font-black text-white ml-2">5.0/5</span>
            <span className="text-white/50 text-sm font-medium">(120+ reviews)</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-0 border border-[#0F172A]/10">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-10 border border-[#0F172A]/10 bg-white hover:bg-[#2563EB] group transition-all duration-300 flex flex-col h-full"
            >
              <div className="text-7xl font-black text-[#2563EB] group-hover:text-[#FBDF24] leading-none mb-4 transition-colors duration-300">&quot;</div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#FBDF24] text-[#FBDF24]" />
                ))}
              </div>
              <p className="text-[#334155] group-hover:text-white/90 italic mb-8 flex-grow leading-relaxed font-medium transition-colors duration-300">
                {r.text}
              </p>
              <div className="border-t border-[#0F172A]/10 group-hover:border-white/20 pt-6 transition-colors duration-300">
                <p className="font-black text-[#0F172A] group-hover:text-white uppercase tracking-wide transition-colors duration-300">{r.name}</p>
                <p className="text-xs text-[#334155]/60 group-hover:text-white/50 uppercase tracking-widest mt-1 font-medium transition-colors duration-300">{r.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;