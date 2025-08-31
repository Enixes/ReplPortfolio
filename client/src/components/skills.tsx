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
      skills: [
        { name: "Java", level: "Expert" },
        { name: "Python", level: "Expert" },
        { name: "C++", level: "Advanced" },
        { name: "C#", level: "Proficient" }
      ],
      color: "text-primary",
      ref: skill1Ref,
      delay: "0s"
    },
    {
      icon: Settings,
      title: "Frameworks",
      skills: [
        { name: "Django", level: "Proficient" },
        { name: "Hibernate", level: "Proficient" },
        { name: "Grafana", level: "Proficient" },
        { name: "Prometheus", level: "Proficient" }
      ],
      color: "text-secondary",
      ref: skill2Ref,
      delay: "0.2s"
    },
    {
      icon: Database,
      title: "Data Engineering",
      skills: [
        { name: "SQL Optimization", level: "Proficient" },
        { name: "Data Orchestration", level: "Proficient" },
        { name: "Async Programming", level: "Proficient" },
        { name: "Performance Tuning", level: "Proficient" }
      ],
      color: "text-primary",
      ref: skill3Ref,
      delay: "0.4s"
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      skills: [
        { name: "AWS", level: "Advanced" },
        { name: "Cloud Deployment", level: "Advanced" },
        { name: "Unix", level: "Advanced" },
        { name: "API Development", level: "Advanced" }
      ],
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
                <div className="space-y-3 text-sm">
                  {skill.skills.map((skillItem) => {
                    const getBadgeStyle = (level: string) => {
                      switch (level) {
                        case 'Expert':
                          return 'bg-green-500/20 text-green-400 border-green-500/30';
                        case 'Advanced':
                          return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
                        case 'Proficient':
                          return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
                        default:
                          return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
                      }
                    };
                    
                    return (
                      <div key={skillItem.name} className="flex items-center justify-between gap-2">
                        <span className="text-foreground flex-1 text-left">{skillItem.name}</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium border flex-shrink-0 ${getBadgeStyle(skillItem.level)}`}>
                          {skillItem.level}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
