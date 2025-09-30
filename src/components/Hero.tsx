import { ArrowDown, Sparkles } from "lucide-react";
import { Button } from "./ui/button"; // Assuming this is from shadcn/ui
import { useEffect, useState } from "react";

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);

  const isMobile = window.innerWidth < 768;
  // Effect for parallax scroll
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section 
      id="home" 
      className="min-h-screen w-full flex items-center justify-center relative overflow-hidden pt-28 pb-16 md:pt-20 md:pb-10"
    >
      {/* Responsive Animated background blobs */}
      <div className="absolute top-10 -left-10 w-64 h-64 md:w-96 md:h-96 bg-primary/20 rounded-full blur-3xl blob-animation"></div>
      <div className="absolute -bottom-10 -right-10 w-64 h-64 md:w-[28rem] md:h-[28rem] bg-accent/20 rounded-full blur-3xl blob-animation-delayed"></div>
      <div className="hidden md:block absolute top-1/2 left-1/4 w-52 h-52 bg-secondary/10 rounded-full blur-3xl animate-pulse-slow"></div>
      
      <div className="container mx-auto px-6 sm:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-16">
          
          {/* Text Content */}
          <div
            className="flex-1 text-center md:text-left"
            // Reduced parallax effect slightly for better performance and feel
            style={{ transform: `translateY(${scrollY * 0.1}px)` }} 
          >
            
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Hi, I'm{" "}
              <span className="text-primary">Pinnu Koushik</span>
            </h1>
            
            <p className="text-xl md:text-2xl font-semibold text-secondary mb-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              Full Stack Developer
            </p>

            <p className="text-md md:text-lg text-muted-foreground mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              Software Engineering student at IIIT Sri City, passionate about building functional and user-centered web applications. Always exploring new technologies and creating solutions that make an impact
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center md:justify-start animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
              <Button size="lg" variant="outline" className="border-2 border-primary text-primary hover:bg-primary hover:text-white dark:hover:text-primary-foreground">
                <a target="_blank" href="https://drive.google.com/file/d/1BpXEZKWjDC_ODwqCvrMDL57ukpzT0EAL/view?usp=drive_link">CV</a>
              </Button>
            </div>
          </div>

          {/* Profile Image with responsive sizing */}
          {!isMobile && (
          <div
            className="flex-1 flex justify-center mt-8 md:mt-0"
            // style={{ transform: `translateY(${scrollY * 0.05}px)` }}
          >
            <div className="relative animate-fade-in" style={{ animationDelay: '0.5s' }}>
  {/* Glowing background */}
  <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-secondary rounded-full blur-2xl opacity-0"></div>

  {/* Image container */}
  <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-primary/50 shadow-2xl shadow-primary/30">
    <img
      src="/Koushik.jpeg"
      alt="Profile"
      className="w-full h-full object-cover"
    />

    {/* Dark overlay */}
    <div className="absolute inset-0 bg-black/10"></div>
  </div>
</div>

          </div>
          )}
        </div>

        {/* Scroll Indicator */}
       
      </div>
    </section>
  );
};

export default Hero;