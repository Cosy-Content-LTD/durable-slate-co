import { MapPin } from "lucide-react";
const areas = [
  "Westminster (SW1)",
  "Millbank",
  "Queen Anne's Gate",
  "City of Westminster",
  "Greater London",
  "Mayfair (W1)",
  "Pimlico (SW1)",
  "Victoria (SW1)",
];

const AreasSection = () => {
  return (
    <section
      className="py-24 bg-center bg-cover bg-no-repeat relative"
      style={{ backgroundImage: `url('https://images.unsplash.com/photo-1487611459768-bd414656ea10?w=800&q=80')` }}
    >
      <div className="absolute inset-0 bg-[#1E3A8A]/92" />
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block bg-[#FBDF24] px-4 py-1 text-xs font-black uppercase tracking-widest text-[#0F172A] mb-6">
            Coverage Areas
          </div>
          <h2 className="text-4xl sm:text-6xl font-black text-white uppercase tracking-tight">Areas We Serve</h2>
          <p className="text-white/60 mt-4 text-lg font-medium">Roofing services across Westminster and Greater London</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-5xl mx-auto">
          {areas.map((area) => (
            <div
              key={area}
              className="flex items-center gap-3 p-4 border border-white/20 bg-white/5 hover:bg-[#2563EB]/50 hover:border-[#FBDF24]/50 transition-all duration-300 group"
            >
              <MapPin className="w-4 h-4 text-[#FBDF24] flex-shrink-0 group-hover:scale-110 transition-transform duration-200" />
              <span className="text-sm font-bold text-white uppercase tracking-wide">{area}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AreasSection;