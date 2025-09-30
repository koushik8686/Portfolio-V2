import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Positions from "@/components/Positions";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import BackgroundBeamsWithCollision from "@/components/backgroundneams";

const Index = () => {
  return (
    <ThemeProvider defaultTheme="light" storageKey="portfolio-theme">
      <div className="min-h-screen">
        <Navbar />
       <BackgroundBeamsWithCollision>
        <Hero />
        </BackgroundBeamsWithCollision>
        <Experience />
        <Projects />
        <Positions/>
        <Skills />
        <Contact />
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default Index;
