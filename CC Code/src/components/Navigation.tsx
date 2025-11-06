import { useState } from "react";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";

interface NavigationProps {
  onCTAClick: () => void;
}

export function Navigation({ onCTAClick }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  
  const navItems = [
    { label: "Über Uns", href: "#about" },
    { label: "Kurse", href: "#courses" },
    { label: "Preise", href: "#pricing" },
    { label: "Ausstattung", href: "#infrastructure" },
    { label: "Kontakt", href: "#contact" },
  ];
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-[#D4AF37]/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-[#D4AF37] flex items-center justify-center">
              <span className="text-black" style={{ fontWeight: 900 }}>CC</span>
            </div>
            <div>
              <p className="text-sm tracking-wider text-[#D4AF37]">CHAMPIONS</p>
              <p className="text-xs tracking-widest">CORNER</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a 
                key={item.label}
                href={item.href}
                className="text-sm tracking-wider hover:text-[#D4AF37] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <Button 
              onClick={onCTAClick}
              size="sm"
              className="bg-[#D4AF37] text-black hover:bg-[#C19F2F]"
            >
              Probetraining
            </Button>
          </div>
          
          <button 
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        
        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            {navItems.map((item) => (
              <a 
                key={item.label}
                href={item.href}
                className="block py-2 hover:text-[#D4AF37] transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <Button 
              onClick={() => {
                onCTAClick();
                setIsOpen(false);
              }}
              className="w-full bg-[#D4AF37] text-black hover:bg-[#C19F2F]"
            >
              Probetraining
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
