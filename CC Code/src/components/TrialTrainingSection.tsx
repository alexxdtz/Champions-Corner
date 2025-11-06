import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

interface TrialTrainingSectionProps {
  onCTAClick: () => void;
}

export function TrialTrainingSection({ onCTAClick }: TrialTrainingSectionProps) {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1667496778214-4a4c527df1f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3hlciUyMHB1bmNoaW5nJTIwYmFnfGVufDF8fHx8MTc2MjMzNzI2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/70" />
      </div>
      
      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="text-center">
          <h2 className="text-5xl mb-6" style={{ fontWeight: 900 }}>
            Werde Teil der<br />
            <span className="text-[#D4AF37]">Champions Corner Familie</span>
          </h2>
          <p className="text-xl text-gray-300 mb-4">
            Starte mit einem kostenlosen Probetraining.
          </p>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            Melde dich über unsere Website per E-Mail an und erlebe echtes Boxtraining in familiärer Atmosphäre. 
            Nach deinem Probetraining laden wir dich zu einem persönlichen Gespräch ein, um deine sportlichen 
            Ziele und die gemeinsame Zukunft zu besprechen.
          </p>
          <Button 
            onClick={onCTAClick}
            size="lg"
            className="bg-[#D4AF37] text-black hover:bg-[#C19F2F] px-8 py-6 text-lg"
          >
            Jetzt Probetraining vereinbaren <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
