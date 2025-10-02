  import { useScrollReveal } from "@/hooks/useScrollReveal";
  // Import icons from react-icons
  import {
    SiReact, SiTypescript, SiTailwindcss, SiNextdotjs, SiNodedotjs,
    SiExpress, SiPostgresql, SiMongodb, SiGit, SiDocker,
    SiFigma, SiPython, SiCplusplus, SiJavascript, SiHtml5,
    SiCss3, SiDjango, SiNumpy, SiPandas, SiScikitlearn, SiMatplotlib
  } from "react-icons/si";
  import { FaAws , FaJava } from "react-icons/fa";


  const Skills = () => {
    const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();
    
  const skillCategories = [
      {
        category: "Programming Languages",
        skills: [
          { name: "Python", icon: <SiPython className="text-blue-500" size="24" /> },
          { name: "Java", icon: <FaJava className="text-orange-500" size="24" /> },
          { name: "C++", icon: <SiCplusplus className="text-blue-700" size="24" /> },
          { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" size="24" /> },
          { name: "TypeScript", icon: <SiTypescript className="text-blue-600" size="24" /> },
        ],
      },
      {
        category: "Frontend",
        skills: [
          { name: "React", icon: <SiReact className="text-sky-400" size="24" /> },
          { name: "Next.js", icon: <SiNextdotjs className="dark:text-white text-black" size="24" /> },
          { name: "HTML5", icon: <SiHtml5 className="text-orange-600" size="24" /> },
          { name: "CSS3", icon: <SiCss3 className="text-blue-600" size="24" /> },
          { name: "Tailwind CSS", icon: <SiTailwindcss className="text-teal-400" size="24" /> },
        ],
      },
      {
        category: "Backend",
        skills: [
          { name: "Node.js", icon: <SiNodedotjs className="text-green-600" size="24" /> },
          { name: "Express.js", icon: <SiExpress className="dark:text-white text-black" size="24" /> },
          { name: "Django", icon: <SiDjango className="text-green-800" size="24" /> },
          { name: "MongoDB", icon: <SiMongodb className="text-green-500" size="24" /> },
          { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-600" size="24" /> },
        ],
      },
      {
        category: "Data Science",
        skills: [
          { name: "NumPy", icon: <SiNumpy className="text-blue-500" size="24" /> },
          { name: "Pandas", icon: <SiPandas className="text-blue-600" size="24" /> },
          { name: "Scikit-Learn", icon: <SiScikitlearn className="text-orange-500" size="24" /> },
        ],
      },
      {
        category: "Tools & DevOps",
        skills: [
          { name: "Git", icon: <SiGit className="text-orange-600" size="24" /> },
          { name: "Docker", icon: <SiDocker className="text-sky-500" size="24" /> },
          { name: "AWS", icon: <FaAws className="text-orange-500" size="24" /> },
          { name: "Figma", icon: <SiFigma className="text-fuchsia-500" size="24" /> },
        ],
      },
    ];

    return (
      <section id="skills" className="py-32 relative overflow-hidden bg-background/95">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div
            ref={titleRef}
            className={`text-center mb-16 scroll-reveal ${titleVisible ? "revealed" : ""}`}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Technical <span className="text-primary">Skills</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A collection of technologies and tools I use to build modern software.
            </p>
          </div>

          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, catIndex) => {
              const { ref, isVisible } = useScrollReveal();
              return (
                <div
                  key={catIndex}
                  ref={ref}
                  className={`scroll-reveal ${isVisible ? "revealed" : ""} bg-card p-8 rounded-2xl border border-border/20 shadow-lg hover:shadow-primary/10 hover:border-primary/30 transition-all duration-300`}
                  style={{ transitionDelay: `${catIndex * 0.1}s` }}
                >
                  <h3 className="text-2xl font-bold mb-6 text-primary">
                    {category.category}
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div
                        key={skillIndex}
                        className="flex items-center gap-3 bg-muted/50 px-4 py-2 rounded-lg border border-transparent hover:border-primary/50 transition-colors"
                      >
                        <span className="text-muted-foreground">{skill.icon}</span>
                        <span className="font-medium text-foreground">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  };

  export default Skills;