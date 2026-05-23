import { Clock, MapPin, MessageSquare, Phone, ShieldCheck } from "lucide-react";
const FooterSection = () => {
  return (
    <footer className="bg-[#0F172A] text-white py-20 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="flex flex-col mb-8">
              <span className="font-display text-4xl font-black tracking-tight text-[#FBDF24] leading-none uppercase">
                Durable Slate
              </span>
              <span className="font-sans text-sm font-black tracking-[0.25em] text-white/40 uppercase leading-none mt-2">
                ROOFING CO.
              </span>
            </a>
            <p className="text-white/50 leading-relaxed max-w-sm mb-10 font-medium">
              Professional roofing services across Westminster and Greater London. Fully insured, certified professionals with 10+ years of proven expertise protecting properties.
            </p>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-[#FBDF24] flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-[#0F172A]" />
              </div>
              <div>
                <p className="font-black text-white uppercase tracking-wide">Fully Insured</p>
                <p className="text-sm text-white/40 font-medium">Certified Professionals</p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-black text-lg mb-8 uppercase tracking-wider text-white">Contact Us</h4>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="w-12 h-12 bg-[#2563EB] flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/40 mb-1 font-bold">Phone</p>
                  <a href="tel:012345678" className="text-2xl font-black hover:text-[#FBDF24] transition-colors duration-200">012345678</a>
                </div>
              </li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-black text-lg mb-8 uppercase tracking-wider text-white">Locations Served</h4>
            <div className="flex gap-4">
              <MapPin className="w-5 h-5 text-[#FBDF24] flex-shrink-0 mt-0.5" />
              <p className="text-white/50 leading-relaxed text-sm font-medium">
                16, Queen Anne&apos;s Gate, Westminster, Millbank, City of Westminster, Greater London, England, SW1H 9AA, United Kingdom.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-white/30 text-xs font-bold tracking-widest uppercase">
          <p>&copy; {new Date().getFullYear()} DURABLE SLATE CO. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* Decorative element */}
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#2563EB]/10 blur-[120px] rounded-full" />
      <div className="absolute top-0 left-0 w-1 h-full bg-[#FBDF24]" />
    </footer>
  );
};

export default FooterSection;