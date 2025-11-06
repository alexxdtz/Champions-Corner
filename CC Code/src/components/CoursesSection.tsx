import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { ArrowRight, Users, Dumbbell, Trophy } from "lucide-react";
import { courses } from "../data/courses";

interface CoursesSectionProps {
  onCTAClick: () => void;
}

export function CoursesSection({ onCTAClick }: CoursesSectionProps) {
  return (
    <section className="py-20 px-4 bg-black">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-5xl mb-4" style={{ fontWeight: 900 }}>
            Kurse für jeden <span className="text-[#D4AF37]">Kämpfer</span>
          </h2>
          <p className="text-xl text-gray-400">
            Egal ob Anfänger, Amateur oder Profi – bei uns findest du dein Zuhause.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {courses.map((course) => (
            <Card 
              key={course.id} 
              className="bg-[#0a0a0a] border-[#D4AF37]/20 hover:border-[#D4AF37] transition-all duration-300 p-6 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl mb-1" style={{ fontWeight: 700 }}>{course.title}</h3>
                  <p className="text-[#D4AF37] text-sm">{course.ageRange}</p>
                </div>
                <div className="text-[#D4AF37] opacity-50 group-hover:opacity-100 transition-opacity">
                  {course.id <= 2 ? <Users className="h-8 w-8" /> : 
                   course.id === 5 ? <Trophy className="h-8 w-8" /> : 
                   <Dumbbell className="h-8 w-8" />}
                </div>
              </div>
              
              <p className="text-gray-400 mb-6">{course.description}</p>
              
              <div className="space-y-2 mb-6">
                {course.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center text-sm text-gray-300">
                    <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full mr-2" />
                    {feature}
                  </div>
                ))}
              </div>
              
              <div className="pt-4 border-t border-[#D4AF37]/20">
                {course.price ? (
                  <div className="flex items-baseline">
                    <span className="text-3xl text-[#D4AF37]" style={{ fontWeight: 900 }}>{course.price} €</span>
                    <span className="text-gray-500 ml-2">/ Monat</span>
                  </div>
                ) : (
                  <p className="text-[#D4AF37] text-sm">{course.specialNote}</p>
                )}
              </div>
            </Card>
          ))}
        </div>
        
        <div className="text-center">
          <Button 
            onClick={onCTAClick}
            size="lg"
            className="bg-[#D4AF37] text-black hover:bg-[#C19F2F]"
          >
            Jetzt Mitglied werden <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
