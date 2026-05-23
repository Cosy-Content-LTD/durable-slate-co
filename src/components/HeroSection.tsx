import { MessageSquare, Phone, ShieldCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import heroImg from "@/assets/hero-plumbing.jpg";
const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-center bg-cover bg-no-repeat overflow-hidden"
      style={{ backgroundImage: `url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80')` }}
    >
      {/* Heavy dark overlay for readability */}
      <div className="absolute inset-0 bg-[#0F172A]/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1E3A8A]/60 to-transparent" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 pt-32 pb-24">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#FBDF24] text-[#0F172A] text-xs font-black uppercase tracking-widest mb-8"
          >
            <span className="w-2 h-2 bg-[#0F172A] rounded-full" />
            Westminster&apos;s Trusted Roofing Experts
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-7xl font-black leading-[1] text-white mb-6 uppercase tracking-tight"
          >
            Built To<br />
            <span className="text-[#FBDF24]">Last.</span><br />
            Roofing<br />
            <span className="text-[#2563EB]">Done Right.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#FBDF24] text-[#FBDF24]" />
              ))}
            </div>
            <p className="text-sm font-bold text-white">
              5.0/5 <span className="text-white/60 font-normal ml-1">based on 120+ verified reviews</span>
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-lg text-white/80 leading-relaxed max-w-xl mb-10 font-medium"
          >
            Durable Slate Co delivers premium roofing solutions across Greater London. With 10+ years of proven expertise, we protect your property with quality materials and expert craftsmanship.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <Button
              size="lg"
              className="h-16 px-10 rounded-none bg-[#FBDF24] hover:bg-[#FBDF24]/90 text-[#0F172A] font-black text-xl gap-4 hover:scale-105 transition-all duration-200 shadow-2xl"
              asChild
            >
              <a href="tel:012345678">
                <Phone className="h-6 w-6" />
                Call 012345678
              </a>
            </Button>
            <Button
              size="lg"
              className="h-16 px-10 rounded-none bg-transparent border-2 border-white text-white font-black text-xl hover:bg-white hover:text-[#0F172A] transition-all duration-200"
              asChild
            >
              <a href="#services">
                Our Services
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex items-center gap-8 text-sm text-white/70 border-t border-white/20 pt-8"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#FBDF24]" />
              <span className="font-bold text-white">Fully Insured</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#FBDF24]" />
              <span className="font-bold text-white">Certified Professionals</span>
            </div>
          </motion.div>
        </div>

        {/* Floating stats card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="absolute bottom-12 right-8 hidden lg:flex bg-[#0F172A] border-l-4 border-[#FBDF24] shadow-2xl p-6 gap-8 divide-x divide-white/10"
        >
          <div>
            <p className="text-4xl font-black text-[#FBDF24]">10+</p>
            <p className="text-[10px] uppercase font-black tracking-widest text-white/50 mt-1">Years Experience</p>
          </div>
          <div className="pl-8">
            <p className="text-4xl font-black text-[#FBDF24]">500+</p>
            <p className="text-[10px] uppercase font-black tracking-widest text-white/50 mt-1">Roofs Completed</p>
          </div>
          <div className="pl-8">
            <p className="text-4xl font-black text-[#FBDF24]">100%</p>
            <p className="text-[10px] uppercase font-black tracking-widest text-white/50 mt-1">Satisfaction</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;