import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";

const NewsSection = () => {
  const news = [
    {
      title: "Titulación de Paula Ovalle",
      excerpt: (
        <div className="space-y-4">
          <p>
            ¡Tenemos la primera graduada del grupo! Paula Ovalle con su trabajo final titulado:{" "}
            <em>"Sistema de Apoyo a la Toma de Decisiones de los Técnicos en el Fútbol"</em>, 
            cuyas slides están disponibles{" "}
            <a
              href="https://olimpia.dcc.uchile.cl/~paula/slides.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="relative text-foreground after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:w-0 after:bg-[hsl(var(--neon))] after:transition-all after:duration-300 hover:text-[hsl(var(--neon))] hover:drop-shadow-[0_0_2px_hsl(var(--neon))] hover:after:w-full"
            >
              aquí
            </a>.
          </p>

          <p>Felicitaciones por el excelente trabajo Paula.</p>

          <p>
            La demo del trabajo la puede encontrar en{" "}
            <a
              href="https://olimpia.dcc.uchile.cl/~paula"
              target="_blank"
              rel="noopener noreferrer"
              className="relative text-foreground break-words after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:w-0 after:bg-[hsl(var(--neon))] after:transition-all after:duration-300 hover:text-[hsl(var(--neon))] hover:drop-shadow-[0_0_2px_hsl(var(--neon))] hover:after:w-full"
            >
              https://olimpia.dcc.uchile.cl/~paula
            </a>.
          </p>
        </div>
      ),
      date: "2024-05-22",
      image: "img/news/pft-paula.jpg",
      featured: true,
    },
  ];

  const formatDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d); // local date, not UTC
  return date.toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};


  const featuredNews = news.find((item) => item.featured);

  return (
    <section id="news" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Noticias 🗞️
          </h2>
        </div>

        {/* Featured News */}
        {featuredNews && (
          <div className="mb-16">
            <Card className="overflow-hidden border-border hover:shadow-xl transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="relative">
                  <img
                    src={featuredNews.image}
                    alt={featuredNews.title}
                    className="w-full h-full object-cover min-h-[300px]"
                  />
                </div>

                <CardContent className="p-8 flex flex-col justify-center">
                  <h3 className="text-3xl font-bold text-foreground mb-4">
                    {featuredNews.title}
                  </h3>

                  {/* Justified multiline excerpt */}
                  <div className="text-muted-foreground text-lg mb-6 text-justify">
                    {featuredNews.excerpt}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span>{formatDate(featuredNews.date)}</span>
                    </div>
                  </div>
                </CardContent>
              </div>
            </Card>
          </div>
        )}

        {/* <div className="text-center">
          <Button size="lg" variant="outline">
            Ver todas las noticias
          </Button>
        </div> */}
      </div>
    </section>
  );
};

export default NewsSection;
