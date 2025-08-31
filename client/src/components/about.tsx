import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export default function About() {
  const titleRef = useScrollReveal();
  const imageRef = useScrollReveal();
  const contentRef = useScrollReveal();

  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 scroll-reveal" ref={titleRef}>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6" data-testid="about-title">
            About Me
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Passionate about building robust, scalable solutions that drive business impact
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="scroll-reveal" ref={imageRef}>
            <img 
              src="https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Modern tech workspace" 
              className="rounded-2xl shadow-2xl w-full"
              data-testid="workspace-image"
            />
          </div>
          
          <div className="scroll-reveal" ref={contentRef}>
            <h3 className="text-3xl font-bold mb-6" data-testid="about-subtitle">
              Senior Software Development Engineer
            </h3>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed" data-testid="about-description">
              With over 5 years of experience at ION Group, I specialize in designing and developing 
              real-time back-office trading systems. I specialize in making a difference - I make 
              existing systems fast and new systems blazingly fast. My expertise lies in backend 
              architecture, multi-threading optimizations, and data orchestration strategies that 
              deliver exceptional performance improvements.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="glass-card p-4 rounded-lg" data-testid="stat-performance">
                <div className="text-2xl font-bold text-primary mb-2">20x</div>
                <div className="text-sm text-muted-foreground">Performance Improvement</div>
              </div>
              <div className="glass-card p-4 rounded-lg" data-testid="stat-downtime">
                <div className="text-2xl font-bold text-secondary mb-2">90%</div>
                <div className="text-sm text-muted-foreground">Downtime Reduction</div>
              </div>
              <div className="glass-card p-4 rounded-lg" data-testid="stat-experience">
                <div className="text-2xl font-bold text-primary mb-2">5+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="glass-card p-4 rounded-lg" data-testid="stat-accuracy">
                <div className="text-2xl font-bold text-secondary mb-2">99%</div>
                <div className="text-sm text-muted-foreground">ML Accuracy</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3" data-testid="tech-tags">
              <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">Java</span>
              <span className="bg-secondary/20 text-secondary px-3 py-1 rounded-full text-sm">Python</span>
              <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">Backend Systems</span>
              <span className="bg-secondary/20 text-secondary px-3 py-1 rounded-full text-sm">Multi-threading</span>
              <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">Data Engineering</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
