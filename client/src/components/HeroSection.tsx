import { Download, Phone, Mail } from "lucide-react";
import { FaLinkedin, FaGithub, FaCode, FaTrophy } from "react-icons/fa";

export default function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <img 
              src="https://images.unsplash.com/photo-1494790108755-2616b612b5cc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=387&h=387" 
              alt="Anjali Pujala - Professional headshot" 
              className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-primary/20 shadow-2xl" 
              data-testid="hero-profile-image"
            />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6" data-testid="hero-title">
            <span className="text-foreground">Hi, I'm </span>
            <span className="text-primary">Anjali</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto" data-testid="hero-subtitle">
            Computer Science Student with AI Honors | Software Engineer Intern | 
            Full-Stack Developer passionate about creating innovative solutions
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a 
              href="https://drive.google.com/file/d/1Ebk1mb_oeT7wmVf6uZzL_PtmGAV8SFGA/view?usp=sharing" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary hover:bg-accent text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center gap-2"
              data-testid="button-download-resume"
            >
              <Download size={20} />
              Download Resume
            </a>
            <button 
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="border border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-colors"
              data-testid="button-get-in-touch"
            >
              Get In Touch
            </button>
          </div>
          
          <div className="flex justify-center space-x-6" data-testid="hero-social-links">
            <a 
              href="https://www.linkedin.com/in/anjali-pujala-b6a2b5259" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors text-2xl"
              data-testid="link-linkedin"
            >
              <FaLinkedin />
            </a>
            <a 
              href="https://github.com/AnjaliPujala" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors text-2xl"
              data-testid="link-github"
            >
              <FaGithub />
            </a>
            <a 
              href="https://leetcode.com/u/Anjali_Pujala/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors text-2xl"
              data-testid="link-leetcode"
            >
              <FaCode />
            </a>
            <a 
              href="https://codeforces.com/profile/AnjaliPujala" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors text-2xl"
              data-testid="link-codeforces"
            >
              <FaTrophy />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
