import { Code, Cog, Lightbulb, Check } from "lucide-react";

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16" data-testid="skills-title">
            <span className="text-primary">Skills</span> & Expertise
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Programming Languages */}
            <div className="gradient-border" data-testid="skills-programming">
              <div className="p-8 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <Code className="text-primary" size={24} />
                  <h3 className="text-xl font-bold text-foreground">Programming</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-foreground">Java</span>
                    <div className="w-20 h-2 bg-muted rounded-full">
                      <div className="w-full h-full bg-primary rounded-full"></div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-foreground">Python</span>
                    <div className="w-20 h-2 bg-muted rounded-full">
                      <div className="w-5/6 h-full bg-primary rounded-full"></div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-foreground">SQL</span>
                    <div className="w-20 h-2 bg-muted rounded-full">
                      <div className="w-4/5 h-full bg-primary rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Technologies */}
            <div className="gradient-border" data-testid="skills-technologies">
              <div className="p-8 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <Cog className="text-primary" size={24} />
                  <h3 className="text-xl font-bold text-foreground">Technologies</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">Data Structures</span>
                  <span className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">Algorithms</span>
                  <span className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">Machine Learning</span>
                  <span className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">React.js</span>
                  <span className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">Node.js</span>
                  <span className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">Azure Cloud</span>
                  <span className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">Flask</span>
                </div>
              </div>
            </div>

            {/* Soft Skills */}
            <div className="gradient-border" data-testid="skills-soft">
              <div className="p-8 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <Lightbulb className="text-primary" size={24} />
                  <h3 className="text-xl font-bold text-foreground">Soft Skills</h3>
                </div>
                <ul className="text-muted-foreground space-y-2">
                  <li className="flex items-center gap-2">
                    <Check className="text-primary" size={16} />
                    Time Management
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="text-primary" size={16} />
                    Problem-solving
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="text-primary" size={16} />
                    Attention to Detail
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="text-primary" size={16} />
                    Initiative
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="text-primary" size={16} />
                    Creativity
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="text-primary" size={16} />
                    Adaptability
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="mt-12" data-testid="certifications">
            <h3 className="text-xl font-bold text-center mb-8">Certifications</h3>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-lg border border-primary/20">Smart Interviews: Smart Coder</span>
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-lg border border-primary/20">edX: Machine Learning with Python</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
