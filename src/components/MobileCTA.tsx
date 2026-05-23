import { MessageSquare, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
const MobileCTA = () => {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-50 p-4 bg-[#0F172A]/95 backdrop-blur-lg border-t border-white/10 flex gap-3">
      <Button className="flex-1 gap-3 h-14 text-base font-black rounded-none bg-[#FBDF24] text-[#0F172A] hover:bg-[#FBDF24]/90 shadow-lg" asChild>
        <a href="tel:012345678">
          <Phone className="h-5 w-5" />
          Call 012345678
        </a>
      </Button>
    </div>
  );
};

export default MobileCTA;