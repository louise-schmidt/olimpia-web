import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, User, ArrowRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

const ArticlesSection = () => {
  const articles = [
    {
      title: "Revisiting PlayeRank",
      excerpt: "In this article we revise the football's performance score called PlayeRank, designed and evaluated by Pappalardo et al. in 2019. First, we analyze the weights extracted from the Linear Support Vector Machine (SVM) that solves the classification problem of ''which set of events has a higher impact on the chances of winning a match''. Here, we notice that the previously published results include the Goal-Scored event during the training phase, which produces inconsistencies. We fix these inconsistencies, and show new weights capable of solving the same problem...",
      author: "Louise Schmidt, Cristian Lillo, Javier Bustos",
      date: "2024-10-26",
      image: "img/articles/playerank.png",
      featured: true,
      tags: ["Football Analysis", "Rankings", "Data Science"],
      url: "https://arxiv.org/abs/2410.20038"
    },
    {
      title: "Challenges in Data Collection and Analysis for Soccer Performance: A Case Study for Defensive Strategies in Chile’s First Division",
      excerpt: "Obtaining, generating, and preparing data for analysis through automated models is not only a long and tedious process, but what we choose and how we do it influences the future of our project. Selecting the right data can be challenging, as there are often many different ways to represent information, making it necessary to consider the specific problem and model requirements.",
      author: "Louise Schmidt",
      date: "2024-11-21",
      image: "img/articles/defense.jpg",
      featured: false,
      tags: ["Defensive Strategies", "Women Chile's First Division"],
      url: "https://www.linkedin.com/pulse/challenges-data-collection-analysis-soccer-case-study-schmidt-aguayo-s91re/"
    },
    {
      title: "Otro por escribir...",
      excerpt: "Understanding how mobile-first design principles are shaping user experiences and the tools designers need to create compelling mobile interfaces.",
      author: "Autor Diferente",
      date: "22-07-2023",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop&crop=center",
      featured: false,
      tags: ["Deporte ", "Ciencia", "Tecnología"],
      url: "/articles/future-of-ai-web-dev"
    },
    {
      title: "Por escribir...",
      excerpt: "Essential strategies and tools for maintaining robust security in cloud-based applications and protecting sensitive data from emerging threats.",
      author: "Alguien Más",
      date: "02-11-2024",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop&crop=center",
      featured: false,
      tags: ["Algo", "Otro", "Data"],
      url: "/articles/future-of-ai-web-dev"
    }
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


  const featuredArticle = articles.find(article => article.featured);
  const regularArticles = articles.filter(article => !article.featured);

  return (
    <section id="articles" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Artículos 🔎
            </h2>
          </div>
        </div>

        {/* Featured Article */}
        {featuredArticle && (
          <div className="mb-16">
            <Card className="overflow-hidden border-border hover:shadow-xl transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
                <div className="lg:col-span-1 relative">
                  <img 
                    src={featuredArticle.image} 
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover min-h-[400px]"
                  />
                </div>
                
                <CardContent className="lg:col-span-2 p-8 flex flex-col justify-center">
                  <h3 className="text-3xl font-bold text-foreground mb-4">
                    <a 
                      href={featuredArticle.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                    >
                      {featuredArticle.title}
                    </a>
                  </h3>
                  <p className="text-muted-foreground text-lg mb-6 leading-relaxed text-justify">
                    {featuredArticle.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {featuredArticle.tags.map((tag, index) => (
                      <span 
                        key={index}
                        className="text-xs bg-accent text-accent-foreground px-2 py-1 rounded"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>  
                  
                  <div>
                    <div className="text-sm font-medium text-foreground">
                      {featuredArticle.author}
                    </div>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3 mr-1" />
                      <span>{formatDate(featuredArticle.date)}</span>
                    </div>
                  </div>

                </CardContent>
              </div>
            </Card>
          </div>
        )}

        {/* Regular Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {regularArticles.map((article, index) => (
            <Card key={index} className="overflow-hidden border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
              <div className="relative">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-3 line-clamp-2 leading-tight">
                  <a 
                    href={article.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    {article.title}
                  </a>
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3 text-justify">
                  {article.excerpt}
                </p>
                <div className="flex flex-wrap gap-1 mb-4">
                  {article.tags.slice(0, 2).map((tag, tagIndex) => (
                    <span 
                      key={tagIndex}
                      className="text-xs bg-accent text-accent-foreground px-2 py-1 rounded"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                
                <div className="mb-4">
                  <div className="text-xs font-medium text-foreground">{article.author}</div>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3 mr-1" />
                    <span>{formatDate(article.date)}</span>
                  </div>
                </div>
                
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" variant="outline">
            Ver todos los artículos
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ArticlesSection;