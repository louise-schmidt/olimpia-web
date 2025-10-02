import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-hero-bg text-hero-foreground overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-hero-bg via-hero-bg to-primary/20"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-glow/10 rounded-full blur-3xl"></div>

      {/* Logos banner pinned near the top */}
      <div className="absolute top-20 md:top-32 left-1/2 -translate-x-1/2 z-20">
        <div className="flex items-center justify-center gap-6 md:gap-10">
          <a
            href="https://ingenieria.uchile.cl/" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <img
              src="/img/logos/fcfm.png"
              alt="Logo FCFM"
              className="h-16 md:h-20 lg:h-24 w-auto object-contain hover:opacity-80 transition-opacity"
            />
          </a>
          <a
            href="https://isci.cl/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/img/logos/isci.png"
              alt="Logo ISCI"
              className="h-12 md:h-16 lg:h-20 w-auto object-contain hover:opacity-80 transition-opacity"
            />
          </a>
        </div>
      </div>

      <div className="container mx-auto px-2 py-32 relative z-10">
        <div className="text-center max-w-5xl mx-auto">

          <div className="mb-8 mt-12 animate-fade-in space-y-2">
            <h1 className="text-5xl md:text-7xl font-bold mb-3 animate-fade-in
               drop-shadow-[0_0_12px_hsl(var(--neon)/0.35)]">
              OlimpIA
            </h1>

            <h2 className="text-4xl md:text-6xl font-bold leading-[1.15] pb-1
                          text-transparent bg-clip-text bg-gradient-to-r
                          from-primary to-[hsl(var(--neon))]">
              Inteligencia Artificial y Deportes
            </h2>
          </div>

          <p className="text-xl md:text-2xl text-hero-foreground/80 mb-8 max-w-3xl mx-auto animate-fade-in">
            Centro de investigación y desarrollo de la Universidad de Chile perteneciente al Instituto de Sistemas Complejos de Ingeniería
          </p>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
