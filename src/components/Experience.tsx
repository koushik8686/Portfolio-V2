import { Briefcase, GraduationCap } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const Experience = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();

  const experiences = [
    {
      type: "work",
      title: "SDE Intern",
      company: "SymplyfyTech",
      image: "/SymplyfyTech.jpeg",
      period: "Dec 2024 – Mar 2025",
      link: "https://www.linkedin.com/company/symplifytech/",
      description:
        "Developed React.js frontends integrated with Django backends for business apps. Optimized queries boosting app performance by 20% and contributed to deployments.",
    },
    {
      type: "work",
      title: "Full Stack Developer",
      company: "DigitalPhora",
      image: "/DigitalPhora.jpeg",
      period: "Mar 2025 – May 2025",
      link: "https://digitalphora.com/",
      description:
        "Built scalable full-stack web apps with Next.js, improving performance and user experience. Collaborated with senior devs on reusable components and optimized workflows.",
    },
  ];

  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div
          ref={titleRef}
          className={`text-center mb-16 scroll-reveal ${
            titleVisible ? "revealed" : ""
          }`}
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
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary/30 via-accent/30 to-secondary/30"></div>

            {experiences.map((exp, index) => {
              const { ref, isVisible } = useScrollReveal();
              return (
                <div
                  key={index}
                  ref={ref}
                  className={`relative mb-12 scroll-reveal ${
                    isVisible ? "revealed" : ""
                  }`}
                  style={{ transitionDelay: `${index * 0.1}s` }}
                >
                  <div
                    className={`absolute top-1 left-4 md:left-1/2 transform -translate-x-1/2 w-5 h-5 rounded-full ${
                      exp.type === "work" ? "bg-primary" : "bg-accent"
                    } ring-4 ring-background shadow-lg`}
                  ></div>

                  <div
                    className={`w-full md:w-1/2 pl-12 md:pl-0 ${
                      index % 2 === 0
                        ? "md:pr-8 md:text-right"
                        : "md:pl-8 md:ml-auto text-left"
                    }`}
                  >
                    <a
                      href={exp.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      {/* --- MODIFICATION: Adjusted padding for mobile --- */}
                      <div className="bg-card p-4 md:p-6 rounded-2xl border-2 border-border shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:scale-[1.03] hover:border-primary/30">
                        <div
                          className={`flex items-center gap-3 mb-4 ${
                            index % 2 === 0
                              ? "md:justify-end"
                              : "md:justify-start"
                          }`}
                        >
                          {index % 2 === 0 && (
                            // --- MODIFICATION: Smaller text for period on mobile ---
                             <span className="text-xs md:text-sm font-semibold px-3 py-1 rounded-full bg-muted">
                              {exp.period}
                            </span>
                          )}
                           <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-border flex-shrink-0">
                            <img
                              src={exp.image}
                              alt={exp.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          {index % 2 !== 0 && (
                             <span className="text-xs md:text-sm font-semibold px-3 py-1 rounded-full bg-muted">
                              {exp.period}
                            </span>
                          )}
                        </div>

                        {/* --- MODIFICATION: Smaller text for title on mobile --- */}
                        <h3 className="text-xl md:text-2xl font-bold mb-2">
                          {exp.title}
                        </h3>
                        {/* --- MODIFICATION: Smaller text for company on mobile --- */}
                        <p className="text-primary font-semibold mb-3 text-base md:text-lg">
                          {exp.company}
                        </p>
                        {/* --- MODIFICATION: Smaller text for description on mobile --- */}
                        <p className="text-sm md:text-base text-muted-foreground leading-relaxed text-left md:text-inherit">
                          {exp.description}
                        </p>
                      </div>
                    </a>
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