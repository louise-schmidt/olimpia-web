import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight } from "lucide-react";

const NewsSection = () => {
  const news = [
    {
      title: "Company Expands to European Markets",
      excerpt: "We're excited to announce our expansion into the European market with new offices in London and Berlin, bringing our innovative solutions closer to European clients.",
      date: "2024-01-15",
      readTime: "3 min read",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop&crop=center",
      featured: true
    },
    {
      title: "New Partnership with Tech Giants",
      excerpt: "Strategic partnership announced with leading technology companies to enhance our AI and machine learning capabilities.",
      date: "2024-01-10",
      readTime: "2 min read",
      category: "Partnerships",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop&crop=center",
      featured: false
    },
    {
      title: "Award for Innovation Excellence",
      excerpt: "Recognized as 'Innovation Company of the Year' by the Digital Excellence Awards for our groundbreaking work in AI solutions.",
      date: "2024-01-05",
      readTime: "4 min read",
      category: "Awards",
      image: "https://images.unsplash.com/photo-1569904005-b04c92b8a0dd?w=600&h=400&fit=crop&crop=center",
      featured: false
    },
    {
      title: "Sustainability Initiative Launch",
      excerpt: "Launching our comprehensive sustainability program aimed at achieving carbon neutrality by 2025 through innovative green technologies.",
      date: "2023-12-28",
      readTime: "5 min read",
      category: "Sustainability",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&h=400&fit=crop&crop=center",
      featured: false
    },
    {
      title: "Team Growth and New Hires",
      excerpt: "Welcoming 50+ new talented professionals to our growing team across development, design, and strategic consulting divisions.",
      date: "2023-12-20",
      readTime: "2 min read",
      category: "Team",
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&h=400&fit=crop&crop=center",
      featured: false
    }
  ];

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const featuredNews = news.find(item => item.featured);
  const regularNews = news.filter(item => !item.featured);

  return (
    <section id="news" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Latest News & Updates
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay updated with the latest developments, announcements, and milestones 
            from our company and the industry.
          </p>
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
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </span>
                  </div>
                </div>
                
                <CardContent className="p-8 flex flex-col justify-center">
                  <div className="mb-4">
                    <span className="text-primary text-sm font-medium bg-primary/10 px-2 py-1 rounded">
                      {featuredNews.category}
                    </span>
                  </div>
                  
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
                      <Clock className="h-4 w-4 ml-4 mr-2" />
                      <span>{featuredNews.readTime}</span>
                    </div>
                    
                    <Button variant="outline">
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </div>
            </Card>
          </div>
        )}

        {/* Regular News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {regularNews.map((item, index) => (
            <Card key={index} className="overflow-hidden border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="relative">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-background/90 text-foreground px-2 py-1 rounded text-xs font-medium">
                    {item.category}
                  </span>
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2">
                  {item.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  {item.excerpt}
                </p>
                
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>{formatDate(item.date)}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{item.readTime}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" variant="outline">
            View All News
          </Button>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;