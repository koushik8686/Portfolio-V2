import React, { useState, useEffect, useRef } from "react";
import { ExternalLink, Briefcase } from "lucide-react";

// Self-contained Card component
const Card = ({ className, children }) => {
  return (
    <div className={`bg-card text-card-foreground shadow-sm rounded-lg ${className}`}>
      {children}
    </div>
  );
};

// Self-contained useScrollReveal hook
const useScrollReveal = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const scrollObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          scrollObserver.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (ref.current) {
      scrollObserver.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        scrollObserver.unobserve(ref.current);
      }
    };
  }, []);

  return { ref, isVisible };
};


const PositionAlignSetting = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();

  const PositionAlignSettings = [
    {
      role: "Tech Team Domain Lead",
      organization: "Epoch IIITS",
      description: "Led a team of developers in the Web/App domain in AI/ML club, overseeing project lifecycles from ideation to deployment. Mentored junior members and facilitated workshops .",
      image: "/Epoch.jpeg",
      links: [
        { name: "Eventsphere", url: "#" },
      ],
    },
    {
      role: "Tech Team Co Lead",
      organization: "IIITS",
      description: "Co-led and mentored a team of 10 student developers through the complete lifecycle of the official website for Abhisarga '25, our annual cultural fest. My role involved defining the project roadmap, delegating tasks, and coordinating development efforts to ensure timely delivery of a high-quality platform.",
      image: "AbhisargaLogo.jpeg",
      links: [
         { name: "Abhisarga 2005", url: "https://abhisarga-iiits.in/" },
      ],
    },
    {
      role: "Epoch Tech Team Core Member",
      organization: "Epoch - IIITS",
      description: "As an integral part of the tech team, I helped plan and run key campus events like hackathons and coding contests.",
      image: "/Epoch.jpeg",
      links: [
       
      ],
    },
    
  ];

  return (
    <section id="PositionAlignSetting" className="py-32 bg-background/95 relative overflow-hidden">
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ease-out ${titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Leadership & <span className="text-primary">Positions</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A timeline of my key roles and responsibilities in various tech teams and initiatives.
          </p>
        </div>

        <div className="space-y-8 max-w-4xl mx-auto">
          {PositionAlignSettings.map((exp, index) => {
            const { ref, isVisible } = useScrollReveal();
            return (
              <div
                key={index}
                ref={ref}
                className={`transition-all duration-700 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                {/* --- MODIFICATION: Adjusted padding, gap, and flex-direction --- */}
                <Card className="group bg-card/80 backdrop-blur-sm border border-border/20 p-4 md:p-6 rounded-2xl flex flex-row items-center gap-4 md:gap-8 transition-all duration-300 ease-in-out hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2">
                  {/* --- MODIFICATION: Smaller image on mobile --- */}
                  <img
                    src={exp.image}
                    alt={exp.role}
                    className="w-24 h-24 md:w-36 md:h-36 rounded-full object-cover flex-shrink-0 border-4 border-primary/20 group-hover:border-primary transition-all duration-300"
                  />
                  
                  {/* --- MODIFICATION: Text is now left-aligned on all screens --- */}
                  <div className="flex-1 text-left">
                    {/* --- MODIFICATION: Smaller heading on mobile --- */}
                    <h3 className="text-foreground text-xl md:text-2xl font-bold mb-1">{exp.role}</h3>
                    <p className="text-primary font-semibold text-sm flex items-center justify-start gap-2 mb-3">
                      <Briefcase className="w-4 h-4" /> {exp.organization}
                    </p>
                    <p className="text-xs sm:text-lg text-muted-foreground leading-relaxed mb-4">
                      {exp.description}
                    </p>
                    
                    <div className="flex items-center justify-start gap-4 mt-2">
                      {exp.links.map((link, linkIdx) => (
                        <a 
                          key={linkIdx} 
                          href={link.url} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-foreground flex items-center gap-2 hover:text-primary transition-colors text-sm font-medium"
                        >
                          <ExternalLink className="w-4 h-4" /> {link.name}
                        </a>
                      ))}
                    </div>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PositionAlignSetting;