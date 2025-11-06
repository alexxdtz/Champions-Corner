import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Mail, MapPin, Phone, ArrowRight } from "lucide-react";

export function ContactSection() {
  return (
    <section className="py-20 px-4 bg-black">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-5xl mb-4" style={{ fontWeight: 900 }}>
            Kontakt & <span className="text-[#D4AF37]">Standort</span>
          </h2>
          <p className="text-xl text-gray-400">
            Hast du Fragen oder willst du direkt durchstarten?<br />
            Schreib uns für dein Probetraining oder besuche uns direkt vor Ort.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <Card className="bg-[#0a0a0a] border-[#D4AF37]/20 p-6 text-center hover:border-[#D4AF37] transition-all">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#D4AF37]/10 rounded-full mb-4">
              <Mail className="h-8 w-8 text-[#D4AF37]" />
            </div>
            <h3 className="text-xl mb-2" style={{ fontWeight: 700 }}>E-Mail</h3>
            <a href="mailto:info@championscorner.de" className="text-[#D4AF37] hover:underline">
              info@championscorner.de
            </a>
          </Card>
          
          <Card className="bg-[#0a0a0a] border-[#D4AF37]/20 p-6 text-center hover:border-[#D4AF37] transition-all">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#D4AF37]/10 rounded-full mb-4">
              <MapPin className="h-8 w-8 text-[#D4AF37]" />
            </div>
            <h3 className="text-xl mb-2" style={{ fontWeight: 700 }}>Adresse</h3>
            <p className="text-gray-400">
              Musterstraße 1<br />
              12345 Musterstadt
            </p>
          </Card>
          
          <Card className="bg-[#0a0a0a] border-[#D4AF37]/20 p-6 text-center hover:border-[#D4AF37] transition-all">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#D4AF37]/10 rounded-full mb-4">
              <Phone className="h-8 w-8 text-[#D4AF37]" />
            </div>
            <h3 className="text-xl mb-2" style={{ fontWeight: 700 }}>Telefon</h3>
            <a href="tel:+491234567890" className="text-[#D4AF37] hover:underline">
              +49 123 4567890
            </a>
          </Card>
        </div>
        
        <div className="text-center">
          <Button 
            size="lg"
            className="bg-[#D4AF37] text-black hover:bg-[#C19F2F]"
            onClick={() => window.location.href = 'mailto:info@championscorner.de'}
          >
            Jetzt E-Mail senden <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
