import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ProjectsSection = () => {
  const projects = [
    {
      title: "Sports Analytics aplicado a Hockey sobre Hielo",
      author: "Sebastián Ferrada",
      date: "2023-09-05",
      category: "Hockey sobre hielo",
      description: "Análisis de rendimiento y toma de decisiones en hockey sobre hielo con métricas avanzadas.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop&crop=center",
      technologies: ["Python", "Pandas", "xG Models", "Plotly"],
      link: "https://olimpia.dcc.uchile.cl/assets/slides/IceHockey.ppt"
    },
    {
      title: "Sports Analytics aplicado al Voleibol",
      author: "José Vera",
      date: "2023-12-10",
      category: "Voleibol",
      description: "Anotación por zonas. Scores x fundamento. Herramientas",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop&crop=center",
      technologies: ["React Native", "Firebase", "Redux", "JWT"],
      link: "https://olimpia.dcc.uchile.cl/assets/slides/Voley.pdf"
    },
    {
      title: "Sports Analytics aplicado al Fútbol",
      author: "Javier Bustos",
      date: "2023-07-11",
      category: "Fútbol",
      description: "Plus-Minus Score. Markov chains. PlayeRank",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop&crop=center",
      technologies: ["Vue.js", "D3.js", "Python", "AWS"],
      link: "https://olimpia.dcc.uchile.cl/assets/slides/CharlaFutDatos.pdf"
    },
    {
      title: "Charla FemPower 2024",
      author: "Javier Bustos",
      date: "2024-06-12",
      category: "Fútbol femenino",
      description: "Cómo evaluar la toma de decisiones en las futbolistas jóvenes: - Si no se tienen datos de tracking. -Si sólo se tienen datos de eventos.",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600&h=400&fit=crop&crop=center",
      technologies: ["Angular", "MQTT", "MongoDB", "Docker"],
      link: "https://olimpia.dcc.uchile.cl/assets/slides/fempower2024.pdf"
    },
    {
      title: "AI Content Platform",
      author: "Paula Ovalle",
      date: "2025-05-05",
      category: "Fútbol",
      description: "Cómo apoyar la toma de decisiones de los entrenadores: - Si no se tienen datos de tracking. - Si se tienen datos de eventos y partidos. - Visualizaciones de apoyo en toma de decisiones",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop&crop=center",
      technologies: ["Next.js", "OpenAI", "Prisma", "Vercel"],
      link: "https://olimpia.dcc.uchile.cl/assets/slides/TFT-PaulaOvalle.pdf"
    }
  ];

  // Format date as DD-MM-YYYY
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    };
    return new Date(dateString).toLocaleDateString("es-CL", options);
  };

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Proyectos 🧩
          </h2>
        </div>

        <div className="flex flex-col gap-8">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Card className="group overflow-hidden border border-border hover:shadow-[0_0_10px_#CCFF00] transition-all duration-300 hover:-translate-y-2 w-full">
                <div className="flex flex-col lg:flex-row">
                  
                  {/* Image Section */}
                  <div className="lg:w-1/3 relative overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-56 lg:h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  {/* Content Section */}
                  <CardContent className="lg:w-2/3 p-6 flex flex-col justify-center">
                    <div className="mb-2">
                      <span className="text-sm text-primary font-medium bg-primary/10 px-2 py-1 rounded-full">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      {project.title}
                    </h3>

                    {/* Author & Date */}
                    <p className="text-xs text-muted-foreground mb-4">
                      Por {project.author} · {formatDate(project.date)}
                    </p>

                    <p className="text-muted-foreground mb-4">{project.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span 
                          key={techIndex}
                          className="text-xs bg-accent text-accent-foreground px-2 py-1 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </CardContent>

                </div>
              </Card>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProjectsSection;
