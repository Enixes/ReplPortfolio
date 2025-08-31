import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Trophy, Heart, ExternalLink, Code } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Projects() {
  const titleRef = useScrollReveal();
  const project1Ref = useScrollReveal();
  const project2Ref = useScrollReveal();

  return (
    <section id="projects" className="py-20 px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 scroll-reveal" ref={titleRef}>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6" data-testid="projects-title">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground">Research and development work</p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Hybrid Social Group Algorithm */}
          <div 
            className="glass-card rounded-2xl overflow-hidden hover:scale-105 transition-transform duration-500 scroll-reveal group"
            ref={project1Ref}
            data-testid="hybrid-algorithm-project"
          >
            <img 
              src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400" 
              alt="AI neural network visualization" 
              className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="p-8">
              <h3 className="text-2xl font-bold mb-4 text-primary">Hybrid Social Group Algorithm</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Developed a meta-heuristic algorithm to overcome local minima and maxima in machine learning. 
                Used for COVID-19 detection from X-ray images with 99.31% accuracy. Published in Cognitive 
                Computation journal and cited in multiple publications.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">Machine Learning</span>
                <span className="bg-secondary/20 text-secondary px-3 py-1 rounded-full text-sm">Algorithm Design</span>
                <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">Research</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="text-sm text-muted-foreground flex items-center">
                  <Trophy className="text-primary mr-2 w-4 h-4" />
                  99.31% Accuracy
                </div>
                <Button variant="ghost" className="text-primary hover:text-primary/80" data-testid="view-publication-btn">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Publication
                </Button>
              </div>
            </div>
          </div>
          
          {/* Lung Disease Prediction */}
          <div 
            className="glass-card rounded-2xl overflow-hidden hover:scale-105 transition-transform duration-500 scroll-reveal group"
            ref={project2Ref}
            data-testid="lung-prediction-project"
          >
            <img 
              src="https://images.unsplash.com/photo-1584515933487-779824d29309?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400" 
              alt="Medical stethoscope and healthcare" 
              className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="p-8">
              <h3 className="text-2xl font-bold mb-4 text-secondary">Lung Disease Prediction</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Automated application to detect and predict onset of lung diseases using X-ray images. 
                Achieved over 99% accuracy using a meta-heuristic algorithm approach for early disease detection 
                and prevention.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-secondary/20 text-secondary px-3 py-1 rounded-full text-sm">Medical AI</span>
                <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">Image Processing</span>
                <span className="bg-secondary/20 text-secondary px-3 py-1 rounded-full text-sm">Healthcare</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="text-sm text-muted-foreground flex items-center">
                  <Heart className="text-secondary mr-2 w-4 h-4" />
                  99%+ Accuracy
                </div>
                <Button variant="ghost" className="text-secondary hover:text-secondary/80" data-testid="view-project-btn">
                  <Code className="w-4 h-4 mr-2" />
                  View Project
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
