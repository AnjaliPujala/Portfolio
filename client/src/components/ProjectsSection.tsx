import { Mail, Users, ExternalLink } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 bg-card/50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16" data-testid="projects-title">
            Featured <span className="text-primary">Projects</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Simple Email Server */}
            <div className="gradient-border" data-testid="project-email-server">
              <div className="p-8 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <Mail className="text-primary" size={24} />
                  <h3 className="text-xl font-bold text-foreground">Simple Email Server</h3>
                </div>
                <p className="text-muted-foreground mb-4">Jul 2025 – Aug 2025</p>
                <p className="text-foreground mb-6">Developed a modular TCP/IP-based email system in Java with SQLite storage and integrated a Python ML model to auto-generate customizable email bodies from subjects.</p>
                <div className="mb-6">
                  <p className="text-sm text-muted-foreground mb-2">Technologies:</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">Java</span>
                    <span className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">Networking</span>
                    <span className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">Machine Learning</span>
                    <span className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">SQLite</span>
                  </div>
                </div>
                <a 
                  href="https://github.com/AnjaliPujala/SimpleEmailServer" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors"
                  data-testid="link-email-server-github"
                >
                  <FaGithub size={16} />
                  View on GitHub
                </a>
              </div>
            </div>

            {/* Employee Management System */}
            <div className="gradient-border" data-testid="project-employee-management">
              <div className="p-8 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="text-primary" size={24} />
                  <h3 className="text-xl font-bold text-foreground">Employee Management System</h3>
                </div>
                <p className="text-muted-foreground mb-4">Jul 2024 – Sep 2024</p>
                <p className="text-foreground mb-6">Led backend development for the task assignment module by designing high-performing RESTful APIs and optimizing MySQL queries for efficient task creation, allocation, and real-time progress tracking.</p>
                <div className="mb-6">
                  <p className="text-sm text-muted-foreground mb-2">Technologies:</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">React.js</span>
                    <span className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">Node.js</span>
                    <span className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">Express.js</span>
                    <span className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">MySQL</span>
                  </div>
                </div>
                <a 
                  href="https://www.linkedin.com/feed/update/urn:li:activity:7224109759015084033/" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors"
                  data-testid="link-employee-management-demo"
                >
                  <FaLinkedin size={16} />
                  View Project Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
