import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Mail, Clock } from "lucide-react";

const ContactSection = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Ubicación",
      details: ["República 695", "Santiago Centro, 8370398", "Región Metropolitana, Chile"],
    },
    {
      icon: Mail,
      title: "Correo electrónico",
      details: ["sebastian.ferrada@uchile.cl"],
    },
    {
      icon: Clock,
      title: "Horario",
      details: ["Lunes - Viernes: 9:00 - 18:00"],
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-20 bg-hero-bg text-hero-foreground overflow-hidden"
    >
      {/* Background gradient overlay (like HeroSection) */}
      <div className="absolute inset-0 bg-gradient-to-br from-hero-bg via-hero-bg to-primary/20"></div>

      {/* Decorative glowing circles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-glow/10 rounded-full blur-3xl"></div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold mb-6 
                      text-transparent bg-clip-text bg-gradient-to-r 
                      from-primary to-[hsl(var(--neon))]"
          >
            ¡Contáctanos!
          </h2>
          <p className="text-xl text-hero-foreground/80 max-w-3xl mx-auto">
            ¿Tienes un proyecto en mente y necesitas nuestra ayuda? <br />
            Coordinemos una reunión e intercambiemos ideas 💡
          </p>
        </div>

        {/* Contact cards */}
        <div className="flex justify-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 max-w-5xl w-full">
            {contactInfo.map((info, index) => (
              <Card
                key={index}
                className="border-border bg-background/80 backdrop-blur-md"
              >
                <CardContent className="p-6">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <info.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">{info.title}</h4>
                      {info.details.map((detail, i) => (
                        <p key={i} className="text-muted-foreground text-sm mb-1">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
