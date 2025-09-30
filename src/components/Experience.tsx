import { Briefcase, GraduationCap } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const Experience = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();
  
  const experiences = [
    {
      type: "work",
      title: "SDE Intern",
      company: "SymplyfyTech",
      image:"/SymplyfyTech.jpeg",
      period: "Dec 2024 – Mar 2025",
      link: "https://www.linkedin.com/company/symplifytech/",
      description: "Developed React.js frontends integrated with Django backends for business apps. Optimized queries boosting app performance by 20% and contributed to deployments.",
    },
    {
      type: "work",
      title: "Full Stack Developer",
      company: "DigitalPhora",
      image:"/DigitalPhora.jpeg",
      period: "Mar 2025 – May 2025",
      link: "https://digitalphora.com/",
      description: " Built scalable full-stack web apps with Next.js, improving performance and user experience.Collaborated with senior devs on reusable components and optimized workflows.",
    },
   
  ];

  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div
          ref={titleRef}
          className={`text-center mb-16 scroll-reveal ${titleVisible ? "revealed" : ""}`}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            My <span className="text-primary">Journey</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A timeline of my professional experience 
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary via-accent to-secondary hidden md:block"></div>

           {experiences.map((exp, index) => {
  const { ref, isVisible } = useScrollReveal();
  return (
    <div
      key={index}
      ref={ref}
      className={`relative mb-16 scroll-reveal ${isVisible ? "revealed" : ""} ${
        index % 2 === 0 ? "md:text-right" : "md:text-left"
      }`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div
        className={`flex flex-col md:flex-row items-start md:items-center gap-8 ${
          index % 2 === 0 ? "md:flex-row-reverse" : ""
        }`}
      >
        {/* Card */}
        <a
          href={exp.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 block"
        >
          <div className="bg-card p-8 rounded-2xl border-2 border-border shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
            
            {/* Top section: image + period */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-border flex-shrink-0">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-sm font-semibold px-4 py-2 rounded-full bg-muted">
                {exp.period}
              </span>
            </div>

            {/* Content */}
            <h3 className="text-2xl font-bold mb-2">{exp.title}</h3>
            <p className="text-primary font-semibold mb-3 text-lg">{exp.company}</p>
            <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
          </div>
        </a>

        {/* Timeline dot */}
        <div className="hidden md:flex items-center justify-center">
          <div className={`w-6 h-6 rounded-full ${exp.type === "work" ? "bg-primary" : "bg-accent"} ring-8 ring-background shadow-lg`}></div>
        </div>

        {/* Spacer for alternating layout */}
        <div className="hidden md:block flex-1"></div>
      </div>
    </div>
  );
})}

          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
