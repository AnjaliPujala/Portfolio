export default function EducationSection() {
  return (
    <section id="education" className="py-20 bg-card/50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16" data-testid="education-title">
            <span className="text-primary">Education</span>
          </h2>
          
          <div className="gradient-border" data-testid="education-svecw">
            <div className="p-8">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Bachelor of Technology in Computer Science</h3>
                  <p className="text-primary font-semibold mb-1">Shri Vishnu Engineering College for Women (SVECW)</p>
                  <p className="text-muted-foreground">Honors in Artificial Intelligence</p>
                </div>
                <div className="text-muted-foreground mt-2 md:mt-0">
                  <span className="bg-muted px-3 py-1 rounded-full text-sm">Oct 2022 – May 2026</span>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <p className="text-foreground font-semibold mb-2" data-testid="academic-performance">Academic Performance</p>
                  <p className="text-muted-foreground">CGPA: <span className="text-primary font-bold">9.4/10</span></p>
                  <p className="text-muted-foreground">AI Honors CGPA: <span className="text-primary font-bold">9.3/10</span></p>
                </div>
                <div>
                  <p className="text-foreground font-semibold mb-2" data-testid="core-subjects">Core Subjects</p>
                  <ul className="text-muted-foreground space-y-1">
                    <li>• Database Management System</li>
                    <li>• Operating Systems</li>
                    <li>• Computer Networks</li>
                    <li>• Object-Oriented Design and Programming</li>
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
