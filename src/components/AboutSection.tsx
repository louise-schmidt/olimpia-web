import { Card, CardContent } from "@/components/ui/card";

const teamMembers = [
  {
    name: "Sebastián Ferrada",
    institution: "IDiA, Universidad de Chile",
    degree: "Doctor en Ciencias",
    role: "Post-Doc en Linköping University, Sweden",
    image: "/img/team/sebastian.jpg",
    url: "https://sferrada.com/"
  },
  {
    name: "Denis Sauré",
    institution: "DII, Universidad de Chile",
    degree: "Doctor en Investigación de Operaciones",
    role: "Experto en Fixtures de Torneos Profesionales",
    image: "/img/team/denis.jpeg",
    url: "https://www.dii.uchile.cl/~dsaure/"
  },
  {
    name: "Javier Bustos",
    institution: "DCC, Universidad de Chile",
    degree: "Doctor en Ciencias",
    role: "Entrenador de Fúbol Femenino",
    image: "/img/team/javier.jpg",
    url: "https://madestro.github.io/"
  },
  {
    name: "Cristian Lillo",
    institution: "DCC, Universidad de Chile",
    degree: "Estudiante Magíster en Ciencias",
    role: "Ingeniero en Computación",
    image: "/img/team/cristian.jpg",
    url: "https://www.linkedin.com/in/cristian-lillo-31ba091b8/"
  },
  {
    name: "Louise Schmidt",
    institution: "DCC, Universidad de Chile",
    degree: "Asistente de Investigación",
    role: "Seleccionada Universitaria Basketball",
    image: "/img/team/louise.jpeg",
    url: "https://www.linkedin.com/in/louise-schmidt-aguayo-19446b20a/"
  },
  {
    name: "José Vera",
    institution: "DCC, Universidad de Chile",
    degree: "Estudiante Ingeniería en Computación",
    role: "Analista Voleibol Universitario",
    image: "/img/team/jose.jpg",
    url: "https://www.linkedin.com/in/jose-vera-n/"
  },
  {
    name: "Catalina Muñoz",
    institution: "DCC, Universidad de Chile",
    degree: "Estudiante Ingeniería en Computación",
    role: "Seleccionada Universitaria Futsal",
    image: "/img/team/cata.jpg",
    url: ""
  },
  {
    name: "Diego Salas",
    institution: "DCC, Universidad de Chile",
    degree: "Estudiante Ingeniería en Computación",
    role: "Miembro Fundador Equipo CD Anakena",
    image: "/img/team/salas.jpeg"
  },
  {
    name: "Martín Leiva",
    institution: "DII, Universidad de Chile",
    degree: "Estudiante Magíster en Gestión de Operaciones",
    role: "Ingeniero Civil Industrial",
    image: "/img/team/martin.jpg",
    url: "https://www.linkedin.com/in/mart%C3%ADn-leiva-salgado/"
  },
];

const alumniMembers = [
  {
    name: "Paula Ovalle",
    institution: "DCC, Universidad de Chile",
    degree: "Ingeniera en Computación",
    role: "Seleccionada Universitaria Handball",
    image: "/img/team/paula.jpg",
    url: "https://www.linkedin.com/in/paula-ovalle-65527920b/",
  }
];

const AboutSection = () => (
  <section id="about" className="py-20 bg-background">
    <div className="container mx-auto px-4">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
          Nuestro Equipo 🤖 
        </h2>
      </div>

      {/* Team Members */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {teamMembers.map((member) => (
          <Card
            key={member.name}
            className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            <CardContent className="p-6 text-center">
              <img
                src={member.image}
                alt={member.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover
                           ring-2 ring-[hsl(var(--neon))] ring-offset-2 ring-offset-background"
              />

              <h4 className="text-xl font-semibold mb-1">
                <a
                  href={member.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  {member.name}
                </a>
              </h4>

              <p className="text-sm font-medium text-primary mb-1">{member.degree}</p>
              <p className="text-sm text-muted-foreground mb-1">{member.institution}</p>
              <p className="text-muted-foreground">{member.role}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Alumni */}
      <h3 className="text-2xl font-semibold text-foreground mt-16 mb-6 text-center">
        Alumni
      </h3>
      <div className="flex flex-wrap justify-center gap-6">
        {alumniMembers.map((member) => (
          <Card
            key={member.name}
            className="w-80 border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            <CardContent className="p-6 text-center">
              <img
                src={member.image}
                alt={member.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover
                           ring-2 ring-[hsl(var(--neon))] ring-offset-2 ring-offset-background"
              />

              <h4 className="text-xl font-semibold mb-1">
                <a
                  href={member.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  {member.name}
                </a>
              </h4>

              <p className="text-sm font-medium text-primary mb-1">{member.degree}</p>
              <p className="text-sm text-muted-foreground mb-1">{member.institution}</p>
              <p className="text-muted-foreground">{member.role}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
