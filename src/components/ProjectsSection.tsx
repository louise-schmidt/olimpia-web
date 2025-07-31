import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const ProjectsSection = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      category: "Web Development",
      description: "A modern, scalable e-commerce solution with advanced analytics and seamless payment integration.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop&crop=center",
      technologies: ["React", "Node.js", "PostgreSQL", "Stripe"],
      link: "#",
      github: "#"
    },
    {
      title: "Healthcare Mobile App",
      category: "Mobile Development",
      description: "HIPAA-compliant mobile application connecting patients with healthcare providers.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop&crop=center",
      technologies: ["React Native", "Firebase", "Redux", "JWT"],
      link: "#",
      github: "#"
    },
    {
      title: "Financial Dashboard",
      category: "Data Visualization",
      description: "Real-time financial analytics dashboard with interactive charts and comprehensive reporting.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop&crop=center",
      technologies: ["Vue.js", "D3.js", "Python", "AWS"],
      link: "#",
      github: "#"
    },
    {
      title: "Smart IoT System",
      category: "IoT Development",
      description: "Comprehensive IoT management system for smart building automation and monitoring.",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600&h=400&fit=crop&crop=center",
      technologies: ["Angular", "MQTT", "MongoDB", "Docker"],
      link: "#",
      github: "#"
    },
    {
      title: "AI Content Platform",
      category: "AI/ML",
      description: "Content generation platform powered by advanced AI models with collaborative editing features.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop&crop=center",
      technologies: ["Next.js", "OpenAI", "Prisma", "Vercel"],
      link: "#",
      github: "#"
    },
    {
      title: "Blockchain Wallet",
      category: "Blockchain",
      description: "Secure multi-currency wallet with DeFi integration and advanced security features.",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&h=400&fit=crop&crop=center",
      technologies: ["React", "Web3.js", "Solidity", "IPFS"],
      link: "#",
      github: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our portfolio of innovative solutions that have helped businesses 
            achieve their digital transformation goals and drive meaningful results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="group overflow-hidden border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 w-full">
                    <div className="flex gap-2">
                      <Button size="sm" variant="secondary" className="bg-white/20 text-white border-white/20 hover:bg-white/30">
                        <ExternalLink className="h-4 w-4 mr-1" />
                        View
                      </Button>
                      <Button size="sm" variant="secondary" className="bg-white/20 text-white border-white/20 hover:bg-white/30">
                        <Github className="h-4 w-4 mr-1" />
                        Code
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              
              <CardContent className="p-6">
                <div className="mb-2">
                  <span className="text-sm text-primary font-medium bg-primary/10 px-2 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{project.title}</h3>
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
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline">
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;