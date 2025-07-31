import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, User, ArrowRight, BookOpen } from "lucide-react";

const ArticlesSection = () => {
  const articles = [
    {
      title: "The Future of AI in Web Development: Trends and Predictions for 2024",
      excerpt: "Exploring how artificial intelligence is revolutionizing web development practices and what developers need to know about upcoming AI-powered tools and frameworks.",
      content: "Artificial intelligence is transforming the landscape of web development at an unprecedented pace. From automated code generation to intelligent testing frameworks, AI is becoming an indispensable tool for modern developers...",
      author: "Alex Thompson",
      authorImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=center",
      date: "2024-01-12",
      readTime: "8 min read",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop&crop=center",
      featured: true,
      tags: ["AI", "Web Development", "Future Tech"]
    },
    {
      title: "Building Scalable Microservices: Best Practices and Common Pitfalls",
      excerpt: "A comprehensive guide to designing and implementing microservices architecture that can scale with your business needs while avoiding common mistakes.",
      content: "Microservices architecture has become the gold standard for building scalable applications, but implementing it correctly requires careful planning and adherence to best practices...",
      author: "Sarah Chen",
      authorImage: "https://images.unsplash.com/photo-1494790108755-2616b612b2e5?w=100&h=100&fit=crop&crop=center",
      date: "2024-01-08",
      readTime: "12 min read",
      category: "Architecture",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop&crop=center",
      featured: false,
      tags: ["Microservices", "Architecture", "Scalability"]
    },
    {
      title: "User Experience Design in the Age of Mobile-First",
      excerpt: "Understanding how mobile-first design principles are shaping user experiences and the tools designers need to create compelling mobile interfaces.",
      content: "With mobile devices accounting for over 60% of web traffic, designing for mobile-first has become not just a best practice, but a necessity for creating successful digital products...",
      author: "Michael Rodriguez",
      authorImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=center",
      date: "2024-01-05",
      readTime: "6 min read",
      category: "Design",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop&crop=center",
      featured: false,
      tags: ["UX Design", "Mobile", "User Interface"]
    },
    {
      title: "Cybersecurity in the Cloud: Protecting Your Digital Assets",
      excerpt: "Essential strategies and tools for maintaining robust security in cloud-based applications and protecting sensitive data from emerging threats.",
      content: "As organizations continue to migrate to cloud infrastructure, understanding and implementing proper security measures becomes critical for protecting sensitive data and maintaining user trust...",
      author: "Emily Johnson",
      authorImage: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop&crop=center",
      date: "2024-01-02",
      readTime: "10 min read",
      category: "Security",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop&crop=center",
      featured: false,
      tags: ["Cybersecurity", "Cloud", "Data Protection"]
    },
    {
      title: "The Rise of Serverless Architecture: Benefits and Implementation",
      excerpt: "Discovering how serverless computing is changing application development and deployment, with practical examples and implementation strategies.",
      content: "Serverless architecture represents a paradigm shift in how we think about application deployment and scaling, offering unprecedented flexibility and cost-effectiveness...",
      author: "David Kim",
      authorImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=center",
      date: "2023-12-28",
      readTime: "7 min read",
      category: "Cloud Computing",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop&crop=center",
      featured: false,
      tags: ["Serverless", "Cloud Computing", "Architecture"]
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

  const featuredArticle = articles.find(article => article.featured);
  const regularArticles = articles.filter(article => !article.featured);

  return (
    <section id="articles" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <BookOpen className="h-8 w-8 text-primary mr-3" />
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Articles & Insights
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Deep dives into technology trends, best practices, and industry insights 
            from our team of experts and thought leaders.
          </p>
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
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                      Featured Article
                    </span>
                  </div>
                </div>
                
                <CardContent className="lg:col-span-2 p-8 flex flex-col justify-center">
                  <div className="mb-4">
                    <span className="text-primary text-sm font-medium bg-primary/10 px-2 py-1 rounded">
                      {featuredArticle.category}
                    </span>
                  </div>
                  
                  <h3 className="text-3xl font-bold text-foreground mb-4">
                    {featuredArticle.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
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
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <img 
                        src={featuredArticle.authorImage} 
                        alt={featuredArticle.author}
                        className="w-10 h-10 rounded-full mr-3 object-cover"
                      />
                      <div>
                        <div className="text-sm font-medium text-foreground">{featuredArticle.author}</div>
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3 mr-1" />
                          <span>{formatDate(featuredArticle.date)}</span>
                          <Clock className="h-3 w-3 ml-3 mr-1" />
                          <span>{featuredArticle.readTime}</span>
                        </div>
                      </div>
                    </div>
                    
                    <Button>
                      Read Article
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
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
                <div className="absolute top-3 left-3">
                  <span className="bg-background/90 text-foreground px-2 py-1 rounded text-xs font-medium">
                    {article.category}
                  </span>
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-3 line-clamp-2 leading-tight">
                  {article.title}
                </h3>
                
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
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
                
                <div className="flex items-center mb-4">
                  <img 
                    src={article.authorImage} 
                    alt={article.author}
                    className="w-8 h-8 rounded-full mr-2 object-cover"
                  />
                  <div>
                    <div className="text-xs font-medium text-foreground">{article.author}</div>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3 mr-1" />
                      <span>{formatDate(article.date)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Clock className="h-3 w-3 mr-1" />
                    <span>{article.readTime}</span>
                  </div>
                  <Button size="sm" variant="ghost">
                    Read More
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" variant="outline">
            View All Articles
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ArticlesSection;