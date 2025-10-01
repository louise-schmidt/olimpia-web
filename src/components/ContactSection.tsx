import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

const ContactSection = () => {
  const contactInfo = [
    { icon: MapPin, title: "Ubicación", details: ["República 695","Santiago Centro, 8370398","Región Metropolitana, Chile"] },
    { icon: Phone, title: "Números de contacto", details: ["+1 (555) 123-4567","+1 (555) 987-6543"] },
    { icon: Mail, title: "Correos electrónicos", details: ["hello@yourcompany.com","support@yourcompany.com","careers@yourcompany.com"] },
    { icon: Clock, title: "Horario", details: ["Lunes - Viernes: 9:00 - 18:00"] },
  ];

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">¡Contáctanos!</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            ¿Tienes un proyecto en mente y necesitas nuestra ayuda? <br />
            Escríbenos para coordinar una reunión e intercambiar ideas 💡
          </p>
        </div>

        {/* STACK EVERYTHING VERTICALLY */}
        <div className="space-y-12">
          {/* 1) FORMULARIO */}
          <Card className="border-border">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-foreground mb-6">Formulario de contacto</h3>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Nombre *</label>
                    <Input
                      placeholder="Juan"
                      required
                      className="border-border focus:border-[hsl(var(--neon))] focus:ring-2 focus:ring-[hsl(var(--neon))] focus-visible:ring-[hsl(var(--neon))] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Apellido *</label>
                    <Input 
                      placeholder="Herrera" 
                      required
                      className="border-border focus:border-[hsl(var(--neon))] focus:ring-2 focus:ring-[hsl(var(--neon))] focus-visible:ring-[hsl(var(--neon))] focus:outline-none" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Correo electrónico *</label>
                    <Input 
                    type="email" 
                    placeholder="correo@ejemplo.cl" 
                    required 
                    className="border-border focus:border-[hsl(var(--neon))] focus:ring-2 focus:ring-[hsl(var(--neon))] focus-visible:ring-[hsl(var(--neon))] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Número de contacto</label>
                    <Input 
                    type="tel" 
                    placeholder="+56 9 1234 5678" 
                    required
                    className="border-border focus:border-[hsl(var(--neon))] focus:ring-2 focus:ring-[hsl(var(--neon))] focus-visible:ring-[hsl(var(--neon))] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Empresa</label>
                  <Input 
                  placeholder="Nombre de la empresa" 
                  required
                  className="border-border focus:border-[hsl(var(--neon))] focus:ring-2 focus:ring-[hsl(var(--neon))] focus-visible:ring-[hsl(var(--neon))] focus:outline-none" 
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Mensaje *</label>
                    <Textarea
                      placeholder="Cuéntanos que tienes en mente"
                      rows={6}
                      required
                      className="border-border resize-none focus:border-[hsl(var(--neon))] focus:ring-2 focus:ring-[hsl(var(--neon))] focus-visible:ring-[hsl(var(--neon))] focus:outline-none"
                    />
                </div>

                <Button type="submit" size="lg" className="w-full md:w-auto">
                  <Send className="mr-2 h-4 w-4" />
                  Enviar
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* 2) INFORMACIÓN DE CONTACTO (DEBAJO DEL FORM) */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-6">Información de contacto</h3>

            {/* Cards in their own responsive grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
              {contactInfo.map((info, index) => (
                <Card key={index} className="border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <info.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">{info.title}</h4>
                        {info.details.map((detail, i) => (
                          <p key={i} className="text-muted-foreground text-sm mb-1">{detail}</p>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

        
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
