import { ExternalLink, Award } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16" data-testid="experience-title">
            Professional <span className="text-primary">Experience</span>
          </h2>
          
          <div className="space-y-8">
            {/* Accenture Experience */}
            <div className="gradient-border" data-testid="experience-accenture">
              <div className="p-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-foreground">Associate Software Engineer Intern</h3>
                    <p className="text-primary font-semibold">Accenture</p>
                    <p className="text-muted-foreground">Bengaluru, India</p>
                  </div>
                  <div className="text-muted-foreground mt-2 md:mt-0">
                    <span className="bg-muted px-3 py-1 rounded-full text-sm">May 2025 – July 2025</span>
                  </div>
                </div>
                <div className="mb-4">
                  <p className="text-muted-foreground mb-2"><strong>Project:</strong> Unilever Frontier Project</p>
                  <p className="text-muted-foreground mb-4"><strong>Technologies:</strong> Azure Cloud, SQL Server</p>
                  <p className="text-foreground">Designed scalable data pipelines using Azure and developed workflows to transform and load data into SQL Server for business reporting.</p>
                </div>
                <a 
                  href="https://drive.google.com/file/u/1/d/1ulBgkG-1zW_3Poo5aadfR6NguLIUDY3s/view" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors"
                  data-testid="link-accenture-certificate"
                >
                  <Award size={16} />
                  View Certificate
                </a>
              </div>
            </div>

            {/* Infosys Experience */}
            <div className="gradient-border" data-testid="experience-infosys">
              <div className="p-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-foreground">Scrum Master Intern</h3>
                    <p className="text-primary font-semibold">Infosys Springboard</p>
                    <p className="text-muted-foreground">Remote</p>
                  </div>
                  <div className="text-muted-foreground mt-2 md:mt-0">
                    <span className="bg-muted px-3 py-1 rounded-full text-sm">Nov 2024 – Jan 2025</span>
                  </div>
                </div>
                <div className="mb-4">
                  <p className="text-muted-foreground mb-2"><strong>Project:</strong> PetHaven</p>
                  <p className="text-muted-foreground mb-4"><strong>Technologies:</strong> Python (Flask), SQLAlchemy, Agile Methodology</p>
                  <p className="text-foreground">Led a 5-member Agile team to deliver secure, role-based multi-factor authentication and a modular data dashboard, improving overall user experience.</p>
                </div>
                <a 
                  href="https://github.com/AnjaliPujala/Pet-Haven-O" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors"
                  data-testid="link-infosys-project"
                >
                  <FaGithub size={16} />
                  View Project
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
