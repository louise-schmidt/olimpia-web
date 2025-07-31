import { Card, CardContent } from "@/components/ui/card";
import { Quote, Star } from "lucide-react";

const ClientsSection = () => {
  const clients = [
    {
      name: "TechCorp Solutions",
      logo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200&h=100&fit=crop&crop=center",
      industry: "Technology"
    },
    {
      name: "Global Finance Inc",
      logo: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=200&h=100&fit=crop&crop=center",
      industry: "Finance"
    },
    {
      name: "HealthCare Plus",
      logo: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=200&h=100&fit=crop&crop=center",
      industry: "Healthcare"
    },
    {
      name: "EcoGreen Energy",
      logo: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=200&h=100&fit=crop&crop=center",
      industry: "Energy"
    },
    {
      name: "RetailMax Chain",
      logo: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200&h=100&fit=crop&crop=center",
      industry: "Retail"
    },
    {
      name: "EduTech Academy",
      logo: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=200&h=100&fit=crop&crop=center",
      industry: "Education"
    }
  ];

  const testimonials = [
    {
      quote: "Working with this team has been transformative for our business. Their expertise in digital solutions helped us achieve a 300% increase in online engagement.",
      author: "Sarah Johnson",
      position: "CEO, TechCorp Solutions",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b2e5?w=100&h=100&fit=crop&crop=center",
      rating: 5
    },
    {
      quote: "The level of professionalism and technical expertise exceeded our expectations. They delivered a complex financial platform ahead of schedule.",
      author: "Michael Chen",
      position: "CTO, Global Finance Inc",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=center",
      rating: 5
    },
    {
      quote: "Their innovative approach to healthcare technology has revolutionized how we serve our patients. Truly exceptional work.",
      author: "Dr. Emily Rodriguez",
      position: "Director, HealthCare Plus",
      avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop&crop=center",
      rating: 5
    }
  ];

  return (
    <section id="clients" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Trusted by Industry Leaders
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're proud to partner with forward-thinking companies across various industries, 
            helping them achieve their digital transformation goals.
          </p>
        </div>

        {/* Client Logos */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-20">
          {clients.map((client, index) => (
            <div key={index} className="flex flex-col items-center group">
              <div className="bg-card rounded-lg p-6 w-full h-24 flex items-center justify-center border border-border hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
                <img 
                  src={client.logo} 
                  alt={client.name}
                  className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <div className="text-center mt-3">
                <div className="font-medium text-foreground text-sm">{client.name}</div>
                <div className="text-xs text-muted-foreground">{client.industry}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-foreground mb-12">
            What Our Clients Say
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-border hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Quote className="h-8 w-8 text-primary mr-2" />
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-6 italic">
                    "{testimonial.quote}"
                  </p>
                  
                  <div className="flex items-center">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.author}
                      className="w-12 h-12 rounded-full mr-4 object-cover"
                    />
                    <div>
                      <div className="font-medium text-foreground">{testimonial.author}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.position}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Client Success Stats */}
        <div className="bg-primary/5 rounded-2xl p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-foreground mb-2">
              Client Success by the Numbers
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">98%</div>
              <div className="text-muted-foreground">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">150+</div>
              <div className="text-muted-foreground">Active Clients</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">89%</div>
              <div className="text-muted-foreground">Repeat Business</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">24h</div>
              <div className="text-muted-foreground">Avg Response Time</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;