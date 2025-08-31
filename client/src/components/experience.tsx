import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Briefcase, GraduationCap, Check } from "lucide-react";

export default function Experience() {
  const titleRef = useScrollReveal();
  const ionRef = useScrollReveal();
  const holisolRef = useScrollReveal();

  return (
    <section id="experience" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 scroll-reveal" ref={titleRef}>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6" data-testid="experience-title">
            Work Experience
          </h2>
          <p className="text-xl text-muted-foreground">My professional journey</p>
        </div>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-0.5 w-0.5 h-full bg-border"></div>
          
          {/* ION Group */}
          <div className="relative mb-16 scroll-reveal" ref={ionRef}>
            <div className="flex items-center mb-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl mr-8 md:absolute md:left-1/2 md:transform md:-translate-x-1/2 z-10">
                <Briefcase className="w-6 h-6" />
              </div>
              <div className="md:w-1/2 md:pr-8">
                <div className="glass-card p-8 rounded-xl hover:shadow-2xl transition-shadow duration-300" data-testid="ion-experience">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-primary">Senior Software Development Engineer</h3>
                      <h4 className="text-xl text-foreground">ION Group</h4>
                      <p className="text-muted-foreground">Noida, India</p>
                    </div>
                    <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">Aug 2020 - Present</span>
                  </div>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start">
                      <Check className="text-primary mr-3 mt-1 w-4 h-4 flex-shrink-0" />
                      Designed and developed ION's flagship real-time back-office trading product XTP
                    </li>
                    <li className="flex items-start">
                      <Check className="text-primary mr-3 mt-1 w-4 h-4 flex-shrink-0" />
                      Led refactoring initiative with Java multi-threading, achieving 20x performance boost
                    </li>
                    <li className="flex items-start">
                      <Check className="text-primary mr-3 mt-1 w-4 h-4 flex-shrink-0" />
                      Developed Alazium log analysis tool, reducing issue analysis time by 30%
                    </li>
                    <li className="flex items-start">
                      <Check className="text-primary mr-3 mt-1 w-4 h-4 flex-shrink-0" />
                      Designed recovery feature reducing end-of-day processing downtime by 90%
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          
          {/* Holisol Logistics */}
          <div className="relative scroll-reveal" ref={holisolRef}>
            <div className="flex items-center mb-4">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center text-white font-bold text-xl mr-8 md:absolute md:left-1/2 md:transform md:-translate-x-1/2 z-10">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div className="md:w-1/2 md:ml-auto md:pl-8">
                <div className="glass-card p-8 rounded-xl hover:shadow-2xl transition-shadow duration-300" data-testid="holisol-experience">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-secondary">Software Development Intern</h3>
                      <h4 className="text-xl text-foreground">Holisol Logistics</h4>
                      <p className="text-muted-foreground">Delhi, India</p>
                    </div>
                    <span className="bg-secondary/20 text-secondary px-3 py-1 rounded-full text-sm">Jun 2019 - Sep 2019</span>
                  </div>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start">
                      <Check className="text-secondary mr-3 mt-1 w-4 h-4 flex-shrink-0" />
                      Developed Daily Run Sheet Generator with Django frontend for delivery optimization
                    </li>
                    <li className="flex items-start">
                      <Check className="text-secondary mr-3 mt-1 w-4 h-4 flex-shrink-0" />
                      Presented application to founder and secured deployment approval
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
