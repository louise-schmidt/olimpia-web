import { Card, CardContent } from "@/components/ui/card";

const teamMembers = [
  {
    name: "Sebastián Ferrada",
    institution: "IDiA, Universidad de Chile",
    degree: "Doctor en Ciencias",
    role: "Post-Doc en Linköping University, Sweden",
    image: "/images/team/alice.jpg",
    url: "https://sferrada.com/"
  },
  {
    name: "Denis Sauré",
    institution: "DII, Universidad de Chile",
    degree: "Doctor en Investigación de Operaciones",
    role: "Experto en fixtures de torneos profesionales",
    image: "/images/team/bob.jpg",
    url: "https://www.dii.uchile.cl/~dsaure/"
  },
  {
    name: "Javier Bustos",
    institution: "DCC, Universidad de Chile",
    degree: "Doctor en Ciencias",
    role: "Entrenador de fúbol femenino",
    image: "/images/team/clara.jpg",
    url: "https://madestro.github.io/"
  },
  {
    name: "Cristian Lillo",
    institution: "DCC, Universidad de Chile",
    degree: "Estudiante Magíster en Ciencias",
    role: "Ingeniero en Computación",
    image: "/images/team/david.jpg",
    url: "https://www.linkedin.com/in/cristian-lillo-31ba091b8/"
  },
  {
    name: "Louise Schmidt",
    institution: "DCC, Universidad de Chile",
    degree: "Asistente de Investigación",
    role: "Seleccionada Universitaria Basketball",
    image: "/images/team/eva.jpg",
    url: "https://www.linkedin.com/in/louise-schmidt-aguayo-19446b20a/"
  },
  {
    name: "José Vera",
    institution: "DCC, Universidad de Chile",
    degree: "Estudiante Ingeniería en Computación",
    role: "Analista voleibol universitario",
    image: "/images/team/frank.jpg",
    url: "https://www.linkedin.com/in/jose-vera-n/"
  },
];


const alumniMembers = [
  {
    name:        "Paula Ovalle",
    institution: "DCC, Universidad de Chile",
    degree:      "Ingeniería en Computación",
    role:        "Seleccionada universitaria handball",
    image:       "/images/team/cristian.jpg",
    url:         "https://www.linkedin.com/in/paula-ovalle-65527920b/",
  }
];

const AboutSection = () => (
  <section id="about" className="py-20 bg-background">
    <div className="container mx-auto px-4">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
          Quienes Somos
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Founded with a vision to bridge the gap…
        </p>
      </div>

      {/* Current Team */}
      <h3 className="text-2xl font-semibold text-foreground mb-6 text-center">
        Equipo Actual
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teamMembers.map((member) => (
          <Card
            key={member.name}
            className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            <CardContent className="p-6 text-center">
              <img
                src={member.image}
                alt={member.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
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
              <p className="text-sm font-medium text-primary mb-2">
                {member.degree}, {member.institution}
              </p>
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
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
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

              <p className="text-sm font-medium text-primary mb-2">
                {member.degree}, {member.institution}
              </p>
              <p className="text-muted-foreground">{member.role}</p>
            </CardContent>
          </Card>
        ))}
      </div>

    </div>
  </section>
);

export default AboutSection;