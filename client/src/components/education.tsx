import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { GraduationCap, Trophy, Medal, Star } from "lucide-react";

export default function Education() {
  const titleRef = useScrollReveal();
  const educationRef = useScrollReveal();
  const awardsRef = useScrollReveal();

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 scroll-reveal" ref={titleRef}>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6" data-testid="education-title">
            Education & Awards
          </h2>
          <p className="text-xl text-muted-foreground">Academic achievements and recognition</p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education */}
          <div className="scroll-reveal" ref={educationRef}>
            <h3 className="text-3xl font-bold mb-8">Education</h3>
            <div className="glass-card p-8 rounded-xl" data-testid="education-card">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="text-white w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-primary mb-2">Bachelor of Technology</h4>
                  <p className="text-lg font-semibold mb-2">Maharaja Agrasen Institute of Technology</p>
                  <p className="text-muted-foreground mb-2">Delhi, India</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Aug 2016 - Jul 2020</span>
                    <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">GPA: 8.25</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Awards */}
          <div className="scroll-reveal" ref={awardsRef}>
            <h3 className="text-3xl font-bold mb-8">Awards & Recognition</h3>
            <div className="space-y-6">
              <div className="glass-card p-6 rounded-xl hover:shadow-xl transition-shadow duration-300" data-testid="board-exam-award">
                <div className="flex items-center space-x-4">
                  <Trophy className="text-primary w-8 h-8" />
                  <div>
                    <h4 className="font-bold">Top 0.01% in Board Exams</h4>
                    <p className="text-sm text-muted-foreground">Awarded by HRD Minister, invited to INSPIRE Program</p>
                  </div>
                </div>
              </div>
              
              <div className="glass-card p-6 rounded-xl hover:shadow-xl transition-shadow duration-300" data-testid="ion-performer-award">
                <div className="flex items-center space-x-4">
                  <Medal className="text-secondary w-8 h-8" />
                  <div>
                    <h4 className="font-bold">Top 0.1% Performer at ION Group</h4>
                    <p className="text-sm text-muted-foreground">Consistently high performance rating</p>
                  </div>
                </div>
              </div>
              
              <div className="glass-card p-6 rounded-xl hover:shadow-xl transition-shadow duration-300" data-testid="jee-award">
                <div className="flex items-center space-x-4">
                  <Star className="text-primary w-8 h-8" />
                  <div>
                    <h4 className="font-bold">JEE Advanced Top 0.01%</h4>
                    <p className="text-sm text-muted-foreground">Ranked in top 0.01% in JEE Advanced 2016</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
