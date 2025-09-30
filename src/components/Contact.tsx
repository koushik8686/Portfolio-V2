import { Mail, Github, Linkedin, Laptop } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const Contact = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();
  const { ref: cardRef, isVisible: cardVisible } = useScrollReveal();
  
const socialLinks = [
  { 
    icon: <Github className="w-6 h-6" />, 
    href: "https://github.com/koushik8686", 
    label: "GitHub", 
    color: "primary" 
  },
  { 
    icon: <Linkedin className="w-6 h-6" />, 
    href: "https://www.linkedin.com/in/koushik-pinnu-ba0873297/", 
    label: "LinkedIn", 
    color: "secondary" 
  },
  { 
    icon: <Mail className="w-6 h-6" />, 
    href: "mailto:pinnukoushikp@gmail.com", 
    label: "Email", 
    color: "success" 
  },
  { 
    icon: <Laptop className="w-6 h-6" />,   // you may need to import Laptop from lucide-react
    href: "https://leetcode.com/u/koushik_1234/", 
    label: "LeetCode", 
    color: "accent" 
  },
];


  return (
    <section id="contact" className="py-32 bg-muted/30 relative overflow-hidden">
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div
          ref={titleRef}
          className={`text-center mb-16 scroll-reveal ${titleVisible ? "revealed" : ""}`}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Get In <span className="text-primary">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            I'm always open to new opportunities and collaborations. Feel free to reach out!
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Card
            ref={cardRef}
            className={`p-12 md:p-16 text-center scroll-reveal ${cardVisible ? "revealed" : ""} bg-card border-2 shadow-2xl`}
          >
            <div className="mb-10">
              <h3 className="text-3xl font-bold mb-4">Let's Work Together</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Whether you have a project in mind or just want to say hello, I'd love to hear from you.
              </p>
            </div>

            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white mb-10 shadow-lg shadow-primary/30 px-8 py-6 text-lg">
              <Mail className="w-6 h-6 mr-3" />
              <a href="mailto:your.email@example.com">Send Me An Email</a>
            </Button>

            <div className="flex justify-center gap-4">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-14 h-14 rounded-xl bg-${link.color}/10 hover:bg-${link.color} text-${link.color} hover:text-white transition-all duration-300 flex items-center justify-center border-2 border-${link.color}/20 hover:border-${link.color} hover:scale-110 hover:shadow-lg`}
                  aria-label={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
