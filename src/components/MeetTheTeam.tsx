import { CheckCircle2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import teamImg from "@/assets/about-plumbing.jpg";
const MeetTheTeam = () => {
  return (
    <section className="py-24 bg-[#0F172A] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-0 items-stretch">
          {/* Image block */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden min-h-[500px]"
          >
            <img
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&q=80"
              alt="Durable Slate Co Professional Roofing Team"
              className="w-full h-full object-cover aspect-square filter saturate-[0.9] contrast-[1.1]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-8">
              <div className="border-l-4 border-[#FBDF24] pl-4">
                <p className="text-white text-lg font-bold italic">&quot;We treat every roof as if it protects our own family. Quality is not optional.&quot;</p>
              </div>
            </div>
          </motion.div>

          {/* Content block */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#1E3A8A] p-12 lg:p-16 flex flex-col justify-center"
          >
            <div className="inline-block bg-[#FBDF24] px-4 py-1 text-xs font-black uppercase tracking-widest text-[#0F172A] mb-8 self-start">
              About Us
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight leading-tight mb-6">
              A Decade of Roofing Excellence
            </h2>
            <p className="text-white/70 leading-relaxed mb-10 font-medium text-lg">
              Durable Slate Co has been protecting homes and businesses across Westminster and Greater London for over 10 years. Our certified team delivers lasting roofing solutions built on trust, skill, and premium materials.
            </p>

            <ul className="space-y-5 mb-12">
              {[
                "10+ Years of Specialist Roofing Experience",
                "Fully Insured & Certified Professionals",
                "Approved Contractor — All Major Roof Systems",
                "Dedicated Westminster & London Support Team",
              ].map((item) => (
                <li key={item} className="flex items-center gap-4">
                  <div className="w-6 h-6 bg-[#FBDF24] flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-[#0F172A]" />
                  </div>
                  <span className="font-bold text-white">{item}</span>
                </li>
              ))}
            </ul>

            <Button
              size="lg"
              className="h-14 px-8 rounded-none bg-[#FBDF24] hover:bg-[#FBDF24]/90 text-[#0F172A] font-black text-base hover:scale-105 transition-all duration-200 self-start"
              asChild
            >
              <a href="tel:012345678">
                <Phone className="w-5 h-5 mr-2" />
                Call Directly: 012345678
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MeetTheTeam;