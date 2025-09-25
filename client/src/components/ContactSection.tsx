import { Mail, Phone } from "lucide-react";
import { FaLinkedin, FaGithub, FaCode, FaTrophy } from "react-icons/fa";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-16" data-testid="contact-title">
            Get In <span className="text-primary">Touch</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Email */}
            <div className="gradient-border" data-testid="contact-email">
              <div className="p-8">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Mail className="text-primary" size={24} />
                  <h3 className="text-xl font-bold text-foreground">Email</h3>
                </div>
                <a 
                  href="mailto:anjalipujala003@gmail.com" 
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-email"
                >
                  anjalipujala003@gmail.com
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="gradient-border" data-testid="contact-phone">
              <div className="p-8">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Phone className="text-primary" size={24} />
                  <h3 className="text-xl font-bold text-foreground">Phone</h3>
                </div>
                <a 
                  href="tel:+919014056134" 
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-phone"
                >
                  +91-9014056134
                </a>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6" data-testid="contact-social-links">
            <a 
              href="https://www.linkedin.com/in/anjali-pujala-b6a2b5259" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-card hover:bg-primary text-muted-foreground hover:text-primary-foreground p-4 rounded-lg transition-colors"
              data-testid="link-contact-linkedin"
            >
              <FaLinkedin size={24} />
            </a>
            <a 
              href="https://github.com/AnjaliPujala" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-card hover:bg-primary text-muted-foreground hover:text-primary-foreground p-4 rounded-lg transition-colors"
              data-testid="link-contact-github"
            >
              <FaGithub size={24} />
            </a>
            <a 
              href="https://leetcode.com/u/Anjali_Pujala/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-card hover:bg-primary text-muted-foreground hover:text-primary-foreground p-4 rounded-lg transition-colors"
              data-testid="link-contact-leetcode"
            >
              <FaCode size={24} />
            </a>
            <a 
              href="https://codeforces.com/profile/AnjaliPujala" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-card hover:bg-primary text-muted-foreground hover:text-primary-foreground p-4 rounded-lg transition-colors"
              data-testid="link-contact-codeforces"
            >
              <FaTrophy size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
