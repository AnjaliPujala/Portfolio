import { Award } from "lucide-react";

export default function MentorshipSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16" data-testid="mentorship-title">
            Mentorship <span className="text-primary">Experience</span>
          </h2>
          
          <div className="gradient-border" data-testid="mentorship-smart-interviews">
            <div className="p-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground">DSA Mentor</h3>
                  <p className="text-primary font-semibold">Smart Interviews</p>
                  <p className="text-muted-foreground">On Campus, SVECW</p>
                </div>
                <div className="text-muted-foreground mt-2 md:mt-0">
                  <span className="bg-muted px-3 py-1 rounded-full text-sm">Sep 2024 – Dec 2024</span>
                </div>
              </div>
              <p className="text-foreground mb-6">Guided 130+ students in solving DSA problems through personalized mentorship to enhance their problem-solving abilities.</p>
              <a 
                href="https://smartinterviews.in/certificate/d3f41849" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors"
                data-testid="link-mentorship-certificate"
              >
                <Award size={16} />
                View Certificate
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
