import { Code2, Palette, Zap } from "lucide-react";
import { Card } from "./ui/card";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const About = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();
  
  const features = [
    {
      icon: <Code2 className="w-8 h-8" />,
      title: "Clean Code",
      description: "Writing maintainable, scalable, and efficient code following best practices.",
      color: "primary",
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Creative Design",
      description: "Crafting beautiful and intuitive user interfaces with attention to detail.",
      color: "accent",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Fast Performance",
      description: "Optimizing applications for speed and excellent user experience.",
      color: "secondary",
    },
  ];

  return (
    <section id="about" className="py-32 bg-muted/30 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div
          ref={titleRef}
          className={`text-center mb-16 scroll-reveal ${titleVisible ? "revealed" : ""}`}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            About <span className="text-primary">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            I'm a passionate developer who loves creating digital experiences that make a difference.
            With expertise in modern web technologies, I bring ideas to life with precision and creativity.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {features.map((feature, index) => {
            const { ref, isVisible } = useScrollReveal();
            return (
              <div
                key={index}
                ref={ref}
                className={`scroll-reveal ${isVisible ? "revealed" : ""}`}
                style={{ transitionDelay: `${index * 0.15}s` }}
              >
                <Card className="p-8 text-center card-hover bg-card border-2 h-full">
                  <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-${feature.color}/10 text-${feature.color} mb-6 border-2 border-${feature.color}/20`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
