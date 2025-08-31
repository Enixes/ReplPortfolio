import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Code, Settings, Database, Cloud } from "lucide-react";

export default function Skills() {
  const titleRef = useScrollReveal();
  const skill1Ref = useScrollReveal();
  const skill2Ref = useScrollReveal();
  const skill3Ref = useScrollReveal();
  const skill4Ref = useScrollReveal();

  const skills = [
    {
      icon: Code,
      title: "Programming",
      skills: ["Java", "Python", "C++", "C#"],
      color: "text-primary",
      ref: skill1Ref,
      delay: "0s"
    },
    {
      icon: Settings,
      title: "Frameworks",
      skills: ["Django", "Hibernate", "Grafana", "Prometheus"],
      color: "text-secondary",
      ref: skill2Ref,
      delay: "0.2s"
    },
    {
      icon: Database,
      title: "Data Engineering",
      skills: ["SQL Optimization", "Data Orchestration", "Async Programming", "Performance Tuning"],
      color: "text-primary",
      ref: skill3Ref,
      delay: "0.4s"
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      skills: ["AWS", "Cloud Deployment", "Unix", "API Development"],
      color: "text-secondary",
      ref: skill4Ref,
      delay: "0.6s"
    }
  ];

  return (
    <section className="py-20 px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 scroll-reveal" ref={titleRef}>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6" data-testid="skills-title">
            Technical Skills
          </h2>
          <p className="text-xl text-muted-foreground">Technologies and tools I work with</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.title}
                className="glass-card p-6 rounded-xl text-center hover:scale-105 transition-all duration-300 scroll-reveal"
                style={{ 
                  animationDelay: skill.delay,
                  animation: 'subtle-glow 4s ease-in-out infinite'
                }}
                ref={skill.ref}
                data-testid={`skill-card-${index}`}
              >
                <Icon className={`w-10 h-10 ${skill.color} mx-auto mb-4`} />
                <h3 className="text-xl font-semibold mb-4">{skill.title}</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  {skill.skills.map((skillItem) => (
                    <div key={skillItem}>{skillItem}</div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
