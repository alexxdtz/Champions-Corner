import { Instagram, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black border-t border-[#D4AF37]/20 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-12 h-12 bg-[#D4AF37] flex items-center justify-center">
                <span className="text-black" style={{ fontWeight: 900 }}>CC</span>
              </div>
              <div>
                <p className="tracking-wider text-[#D4AF37]" style={{ fontWeight: 700 }}>CHAMPIONS</p>
                <p className="text-xs tracking-widest">CORNER</p>
              </div>
            </div>
            <p className="text-sm text-gray-400">
              Home of Fighters – Wo echte Champions geboren werden.
            </p>
          </div>
          
          <div>
            <h3 className="mb-4" style={{ fontWeight: 700 }}>Kontakt</h3>
            <div className="space-y-2 text-sm text-gray-400">
              <p>Musterstraße 1</p>
              <p>12345 Musterstadt</p>
              <p className="text-[#D4AF37]">info@championscorner.de</p>
              <p>+49 123 4567890</p>
            </div>
          </div>
          
          <div>
            <h3 className="mb-4" style={{ fontWeight: 700 }}>Folge uns</h3>
            <div className="flex space-x-4 mb-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 flex items-center justify-center rounded-full transition-colors"
              >
                <Instagram className="h-5 w-5 text-[#D4AF37]" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 flex items-center justify-center rounded-full transition-colors"
              >
                <Youtube className="h-5 w-5 text-[#D4AF37]" />
              </a>
            </div>
            <p className="text-sm text-gray-400">
              Täglich neue Motivation & Einblicke
            </p>
          </div>
        </div>
        
        <div className="border-t border-[#D4AF37]/20 pt-8 text-center">
          <p className="text-sm text-gray-400 mb-2">
            © 2025 Champions Corner – Home of Fighters
          </p>
          <p className="text-xs text-[#D4AF37]">
            #homeoffighters #championscorner
          </p>
        </div>
      </div>
    </footer>
  );
}
