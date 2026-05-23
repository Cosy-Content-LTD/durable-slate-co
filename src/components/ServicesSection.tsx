import { AlertTriangle, ChevronRight, Droplets, Flame, PenTool, Siren, Wrench } from "lucide-react";
import { motion } from "framer-motion";
const services = [
  {
    icon: Flame,
    title: "Roof Installations",
    desc: "Full new roof installations using premium slate, tile, and flat roofing systems engineered for longevity.",
  },
  {
    icon: AlertTriangle,
    title: "Emergency Repairs",
    desc: "Fast emergency response for storm damage, leaks, and structural failures — protecting your property immediately.",
  },
  {
    icon: Droplets,
    title: "Leak Detection & Repair",
    desc: "Advanced leak detection methods to locate and fix the source of roofing leaks with lasting, weatherproof solutions.",
  },
  {
    icon: Wrench,
    title: "Roof Maintenance",
    desc: "Regular maintenance programmes to extend roof life, prevent costly damage, and keep your warranty valid.",
  },
  {
    icon: PenTool,
    title: "Guttering & Drainage",
    desc: "Complete guttering installation and repair services to ensure proper water drainage and structural protection.",
  },
  {
    icon: Siren,
    title: "Chimney & Flashing",
    desc: "Expert chimney repointing, flashing repair, and weatherproofing to prevent water ingress at critical junctions.",
  },
];

const ServicesSection = () => (
  <section id="services" className="py-24 bg-[#F8FAFC]">
    <div className="max-w-7xl mx-auto px-6 sm:px-8">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6">
        <div className="max-w-2xl">
          <div className="inline-block bg-[#2563EB] px-4 py-1 text-xs font-black uppercase tracking-widest text-white mb-6">
            Our Services
          </div>
          <h2 className="text-4xl sm:text-6xl font-black text-[#0F172A] uppercase tracking-tight leading-tight">
            Expert Roofing<br />Solutions
          </h2>
        </div>
        <p className="text-[#334155] text-lg font-medium leading-relaxed max-w-md">
          Comprehensive roofing services for residential and commercial properties across Greater London.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-0 border border-[#0F172A]/10">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="group bg-white p-8 border border-[#0F172A]/10 hover:bg-[#2563EB] transition-all duration-300 flex flex-col h-full"
          >
            <div className="w-14 h-14 bg-[#2563EB] group-hover:bg-[#FBDF24] flex items-center justify-center mb-6 transition-colors duration-300">
              <s.icon className="h-7 w-7 text-white group-hover:text-[#0F172A] transition-colors duration-300" />
            </div>
            <h3 className="text-xl font-black text-[#0F172A] group-hover:text-white mb-3 uppercase tracking-wide transition-colors duration-300">
              {s.title}
            </h3>
            <p className="text-[#334155] group-hover:text-white/80 leading-relaxed mb-6 flex-grow font-medium transition-colors duration-300">
              {s.desc}
            </p>
            <a
              href="tel:012345678"
              className="inline-flex items-center gap-2 text-sm font-black text-[#2563EB] group-hover:text-[#FBDF24] group-hover:gap-3 transition-all duration-300 uppercase tracking-wide"
            >
              Call to Book <ChevronRight className="w-4 h-4" />
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;