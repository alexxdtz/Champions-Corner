import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { User, BookOpen, Video, Award, ArrowRight } from "lucide-react";

export function PersonalTrainingSection() {
  return (
    <section className="py-20 px-4 bg-[#0a0a0a]">
      <div className="container mx-auto max-w-4xl">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <User className="h-16 w-16 text-[#D4AF37] mb-6" />
            <h2 className="text-4xl mb-4" style={{ fontWeight: 900 }}>
              Individuelles <span className="text-[#D4AF37]">Coaching</span>
            </h2>
            <p className="text-lg text-gray-300 mb-4">
              Für alle, die noch mehr wollen: Personal Training mit unseren Top-Trainern ist gegen Aufpreis buchbar.
            </p>
            <p className="text-gray-400">
              Hier bekommst du volle Aufmerksamkeit, individuelle Technikverbesserung und maßgeschneiderte Trainingspläne.
            </p>
          </div>
          <div className="flex-1">
            <img 
              src="https://images.unsplash.com/photo-1620123569521-7a77a5c6ea87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3hpbmclMjB0cmFpbmluZyUyMGtpZHN8ZW58MXx8fHwxNzYyMzM3MjY3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Personal Training"
              className="rounded-lg border-2 border-[#D4AF37]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function DigitalAnalysisSection() {
  return (
    <section className="py-20 px-4 bg-black">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <div className="bg-gradient-to-br from-[#D4AF37]/20 to-[#8B0000]/20 p-8 rounded-lg border border-[#D4AF37]/30">
              <Video className="h-12 w-12 text-[#D4AF37] mb-4" />
              <div className="space-y-4 text-gray-300">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-[#D4AF37] rounded-full" />
                  <p>Videoauswertungen deiner Trainingseinheiten</p>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-[#D4AF37] rounded-full" />
                  <p>Detaillierte Fortschrittsdaten</p>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-[#D4AF37] rounded-full" />
                  <p>Persönliche Empfehlungen</p>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-[#D4AF37] rounded-full" />
                  <p>Exklusiver Login-Bereich</p>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-4xl mb-6" style={{ fontWeight: 900 }}>
              Trainingsanalyse<br />
              für <span className="text-[#D4AF37]">Profis</span>
            </h2>
            <p className="text-lg text-gray-300 mb-4">
              Für unsere Profi-Mitglieder bieten wir exklusive digitale Trainingsanalysen.
            </p>
            <p className="text-gray-400">
              Über den Login-Bereich erhalten sie Zugriff auf Videoauswertungen, 
              Fortschrittsdaten und persönliche Empfehlungen.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrainerSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-[#0a0a0a] to-black">
      <div className="container mx-auto max-w-4xl text-center">
        <Award className="h-16 w-16 text-[#D4AF37] mx-auto mb-6" />
        <h2 className="text-5xl mb-6" style={{ fontWeight: 900 }}>
          Unsere Trainer –<br />
          echte <span className="text-[#D4AF37]">Champions</span>
        </h2>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Alle Trainer von Champions Corner sind aktive oder ehemalige Boxer mit nationalen und internationalen Erfolgen. 
          Auf unserer Website findest du ihre Profile, Erfolge und Spezialisierungen.
        </p>
        <Button 
          size="lg"
          className="bg-[#D4AF37] text-black hover:bg-[#C19F2F]"
        >
          Trainer kennenlernen <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </section>
  );
}

export function KnowledgeSection() {
  return (
    <section className="py-20 px-4 bg-black">
      <div className="container mx-auto max-w-4xl text-center">
        <BookOpen className="h-16 w-16 text-[#D4AF37] mx-auto mb-6" />
        <h2 className="text-5xl mb-6" style={{ fontWeight: 900 }}>
          Lerne Boxen <span className="text-[#D4AF37]">verstehen</span>
        </h2>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          In unserem Online-Bereich erfährst du alles über Technik, Ernährung und Geschichte des Boxens. 
          Egal ob du gerade anfängst oder schon kämpfst – Wissen ist deine stärkste Waffe.
        </p>
        <Button 
          size="lg"
          className="bg-[#D4AF37] text-black hover:bg-[#C19F2F]"
        >
          Mehr über Boxen lernen <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </section>
  );
}

export function PartnersSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-[#0a0a0a] to-black">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-5xl mb-8 text-center" style={{ fontWeight: 900 }}>
          Unsere <span className="text-[#D4AF37]">Partner</span>
        </h2>
        
        <Card className="bg-black border-[#D4AF37]/30 p-8 text-center">
          <div className="mb-6">
            <div className="inline-block bg-white px-8 py-4 rounded-lg">
              <p className="text-black" style={{ fontWeight: 900, fontSize: '2rem' }}>NIKE</p>
            </div>
          </div>
          <p className="text-lg text-gray-300 mb-4">
            Champions Corner ist stolzer Partner von Nike – gemeinsam leben wir den Spirit des modernen Boxens.
          </p>
          <p className="text-gray-400">
            Außerdem arbeiten wir mit lokalen Schulen und Verbänden zusammen, 
            um Nachwuchs zu fördern und Talente zu entdecken.
          </p>
        </Card>
      </div>
    </section>
  );
}
