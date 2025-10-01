import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight } from "lucide-react";

const NewsSection = () => {
  const news = [
    {
      title: "Company Expands to European Markets",
      excerpt: "We're excited to announce our expansion into the European market with new offices in London and Berlin, bringing our innovative solutions closer to European clients.",
      date: "2024-01-15",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop&crop=center",
      featured: true
    }
  ];

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      day:   "2-digit",
      month: "long",
      year:  "numeric",
    };
    // 'es-ES' gives you "12 de enero de 2024"
    return new Date(dateString).toLocaleDateString("es-ES", options);
  };

  const featuredNews = news.find(item => item.featured);
  const regularNews = news.filter(item => !item.featured);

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
                  
                  <p className="text-muted-foreground text-lg mb-6">
                    {featuredNews.excerpt}
                  </p>
                  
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

        <div className="text-center">
          <Button size="lg" variant="outline">
            Ver todas las noticias
          </Button>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;