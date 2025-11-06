import { CheckCircle2 } from "lucide-react";
import { infrastructure } from "../data/courses";

export function InfrastructureSection() {
  return (
    <section className="py-20 px-4 bg-black relative overflow-hidden">
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1632077804406-188472f1a810?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwZ3ltJTIwZXF1aXBtZW50fGVufDF8fHx8MTc2MjIzOTg2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <h2 className="text-5xl mb-12 text-center" style={{ fontWeight: 900 }}>
          Unsere <span className="text-[#D4AF37]">Ausstattung</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {infrastructure.map((item, index) => (
            <div 
              key={index} 
              className="flex items-start space-x-4 bg-[#0a0a0a]/80 backdrop-blur-sm p-6 rounded-lg border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all"
            >
              <CheckCircle2 className="h-6 w-6 text-[#D4AF37] flex-shrink-0 mt-1" />
              <p className="text-lg">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
