import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

interface HeroSectionProps {
  onCTAClick: () => void;
}

export function HeroSection({ onCTAClick }: HeroSectionProps) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1570456606214-1cddd2744fe2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3hpbmclMjBneW0lMjB0cmFpbmluZ3xlbnwxfHx8fDE3NjIzMzcyNjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/80" />
      </div>
      
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="text-[#D4AF37] mb-4 tracking-[0.2em] uppercase">Home of Fighters</p>
          <h1 className="text-6xl md:text-8xl mb-6 tracking-tight" style={{ fontWeight: 900 }}>
            CHAMPIONS<br />
            <span className="text-[#D4AF37]">CORNER</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-3xl mx-auto">
            Willkommen bei Champions Corner – dem Boxgym, in dem echte Kämpfer geboren werden. 
            Unser Ziel ist es, die Boxwelt zu dominieren und die besten Athleten auszubilden. 
            Hier trainierst du mit Herz, Disziplin und Leidenschaft.
          </p>
          <Button 
            onClick={onCTAClick}
            size="lg"
            className="bg-[#D4AF37] text-black hover:bg-[#C19F2F] px-8 py-6 text-lg"
          >
            Probetraining anfragen <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-10" />
    </div>
  );
}
