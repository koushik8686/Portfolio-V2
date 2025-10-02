import { ExternalLink, Github } from "lucide-react";
import { Card } from "./ui/card";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useTheme } from "./ThemeProvider";
import { useState, useEffect } from "react";
import { HoverEffect } from "./HoverCard";

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  github: string;
  demo?: string;
  className: string;
}

// ProjectCard component with mobile optimizations
const ProjectCard = ({
  project,
  index,
}: {
  project: Project;
  index: number;
}) => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`scroll-reveal ${isVisible ? "revealed" : ""} ${
        project.className
      }`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <Card
        className="relative overflow-hidden h-full border-2 rounded-xl 
             transition-shadow duration-300
             shadow-[0_4px_15px_rgba(185,92,244,0.4)]
             hover:shadow-[0_8px_34px_rgba(125,13,195,0.5)]"
      >
        <img
          src={project.image}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/100 via-black/60 to-black/30"></div>

        <div className="relative z-10 flex flex-col justify-end h-full p-4 md:p-6 text-white">
          <h3 className="text-xl md:text-2xl font-bold mb-2">{project.title}</h3>

          {/* --- MODIFICATION: Text is smaller and truncated to 3 lines on mobile --- */}
          <p className="text-sm md:text-base text-white/90 leading-relaxed mb-4 line-clamp-3 md:line-clamp-none">
            {project.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
               // --- MODIFICATION: Smaller text on mobile ---
              className="flex items-center gap-2 text-xs md:text-sm bg-white/10 px-3 py-1 rounded-md"
            >
              <Github className="w-4 h-4" /> Code
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                 // --- MODIFICATION: Smaller text on mobile ---
                className="flex items-center gap-2 text-xs md:text-sm bg-white/10 px-3 py-1 rounded-md"
              >
                <ExternalLink className="w-4 h-4" /> Live Demo
              </a>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag: string, idx: number) => (
              <span
                key={idx}
                className="text-xs bg-primary/80 px-2 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};

const Projects = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();
  const [showAllProjects, setShowAllProjects] = useState(true);
  const projects = [
    {
      title: "LeetWars",
      description:
        "LeetWars adds a social layer to LeetCode by enabling users to track progress with detailed analytics, compare profiles with friends, and view group comparisons for teams and coding communities.",
      image: "/LeetWars.png",
      tags: ["Next.js", "MongoDB", "Redux", "Leetocde API"],
      github: "https://github.com/koushik8686/leetwars",
      demo: "https://leet-wars.vercel.app/",
      className: "md:col-span-2 md:row-span-2",
    },
    {
      title: "Eventsphere",
      description: "Event Management platform.",
      image: "/EventSphere.png",
      tags: ["React", "MongoDB", "Express.js"],
      github: "https://github.com/koushik8686/Events",
      demo: "https://eventsphere-beta.vercel.app/",
      className: "md:col-span-1",
    },
    {
      title: "Sybil Attack Defence",
      description:
        "Demo and defence mechanism for Sybil attacks in social networks.",
      image: "/Sybil.jpeg",
      tags: ["CyberSecurity", "JavaScript"],
      github: "https://github.com/koushik8686/sybil-attack-defence",
      className: "md:col-span-1",
    },
    {
      title: "Tamil-Telugu Translator",
      description: "A translation system from scratch using NLP techniques.",
      image: "/Translator.png",
      tags: ["NLP Techniques", "Translation"],
      github: "https://github.com/koushik8686/Tamil-Telugu",
      className: "md:col-span-2",
    },
    {
      title: "Visual Question Answering",
      description:
        "A VQA system using Mixture Of Experts architecture reinforced with RAG system.",
      image: "/VQA.png",
      tags: ["TypeScript", "TensorFlow", "AI"],
      github: "https://github.com/koushik8686/Visual-Question-Answering",
      className: "md:col-span-2",
    },
    {
      title: "GlomeMate",
      description:
        "An AI-powered geo-guidance platform that enhances travel by providing personalized recommendations, smart itinerary planning, expense tracking, and real-time insights. Integrates Google Maps, Google Calendar, UPI data, and AI models for a seamless travel experience.",
      image:
        "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=600&h=400&fit=crop",
      tags: [
        "Next.js",
        "UPI",
        "Express.js",
        "MongoDB",
        "Python",
        "Google APIs",
        "AI/ML",
      ],
      github: "https://github.com/koushik8686/Gloemate",
      className: "md:col-span-2 md:row-span-2",
    },
    {
      title: "Spectra 2025",
      description:
        "Official website for the annual sports fest of IIIT Sri City featuring team profiles, game schedules, registrations, real-time score updates, and photo galleries. Designed for an engaging and interactive event experience.",
      image: "/Spectra.png",
      tags: ["Next.js", "Tailwind", "Firebase", "Realtime"],
      github: "https://github.com/koushik8686/abhisarga",
      demo: "https://spectra-iiits.vercel.app",
      className: "md:col-span-2 md:row-span-2",
    },
    {
      title: "MedCrypt",
      description:
        "Hybrid cryptographic-steganographic framework for secure medical data transmission.",
      image: "/Stego.png",
      tags: ["Python", "Cryptography", "Security"],
      github: "https://github.com/koushik8686/medcrypt",
      className: "md:col-span-1",
    },
    {
      title: "Cricket",
      description: "Cricket score tracker with saved player and match stats.",
      image: "/Cricket.png",
      tags: ["EJS", "API", "Sports"],
      github: "https://github.com/koushik8686/cricket",
      demo: "#",
      className: "md:col-span-1",
    },
    {
      title: "BnB Final",
      description:
        "A platform to host and manage tournaments between corporate offices with booking and scheduling features.",
      image: "/BitNBuild.png",
      tags: ["React.js", "MongoDb", "Tailwind"],
      github: "https://github.com/koushik8686/bnb-final",
      className: "md:col-span-3",
    },

    {
      title: "Auction Platform",
      description: "A web app for live auctions with real-time bidding",
      image: "/Auction.png",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO"],
      github: "https://github.com/koushik8686/FDFED-2",
      demo: "https://fdfed-iota.vercel.app/",
      className: "md:col-span-1",
    },
    {
      title: "Abhisarga 2025",
      description: "Cultural fest website with interactive schedule .",
      image: "/Abhisarga.png",
      tags: ["React", "Fest"],
      github: "https://github.com/koushik8686/abhisarga",
      demo: "https://abhisarga-iiits.in/",
      className: "md:col-span-2",
    },
    {
      title: "Startup Management",
      description: "Platform for managing startup, tracking progress.",
      image:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=400&fit=crop",
      tags: ["React.js", "Express.js", "Socket.IO"],
      github: "https://github.com/koushik8686/StartupManagement",
      className: "md:col-span-2",
    },
  ];
  useEffect(() => {
    if (window.innerWidth < 768) {
      setShowAllProjects(false);
    }
  }, []);
  const { theme, setTheme } = useTheme();
  return (
    <section id="projects" className="py-24 bg-background/95 relative overflow-hidden">
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div
          ref={titleRef}
          className={`text-center mb-16 scroll-reveal ${
            titleVisible ? "revealed" : ""
          }`}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Here are some of my recent projects that showcase my skills and
            creativity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[22rem]">
          {(showAllProjects ? projects : projects.slice(0, 5)).map(
            (project, index) => {
              return (
                <ProjectCard key={index} project={project} index={index} />
              );
            }
          )}
        </div>

        {!showAllProjects && projects.length > 5 && (
          <div className="flex justify-center mt-8 md:hidden">
            <button
              onClick={() => setShowAllProjects(true)}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            >
              View More Projects ({projects.length - 5} more)
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;