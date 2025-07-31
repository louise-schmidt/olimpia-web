import { Card, CardContent } from "@/components/ui/card";
import { Users, Target, Award, Zap } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: Users,
      title: "Expert Team",
      description: "Our diverse team of specialists brings together decades of experience in design, development, and strategy."
    },
    {
      icon: Target,
      title: "Client-Focused",
      description: "We put our clients at the center of everything we do, ensuring solutions that truly meet their needs."
    },
    {
      icon: Award,
      title: "Award Winning",
      description: "Recognition from industry leaders for our innovative approaches and exceptional project deliveries."
    },
    {
      icon: Zap,
      title: "Fast Delivery",
      description: "Efficient processes and cutting-edge tools enable us to deliver high-quality results on time."
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About Our Company
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Founded with a vision to bridge the gap between innovative technology and business success, 
            we've been helping companies transform their digital presence for over 8 years.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="animate-slide-in">
            <h3 className="text-3xl font-bold text-foreground mb-6">
              Driving Innovation Since 2016
            </h3>
            <p className="text-lg text-muted-foreground mb-6">
              We started as a small team of passionate developers and designers with a simple mission: 
              to create digital solutions that not only look amazing but also drive real business results.
            </p>
            <p className="text-lg text-muted-foreground mb-6">
              Today, we're proud to be a trusted partner for businesses ranging from innovative startups 
              to Fortune 500 companies, helping them navigate the digital landscape with confidence.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="text-center p-4 bg-accent rounded-lg">
                <div className="text-2xl font-bold text-primary mb-1">500M+</div>
                <div className="text-sm text-muted-foreground">Users Reached</div>
              </div>
              <div className="text-center p-4 bg-accent rounded-lg">
                <div className="text-2xl font-bold text-primary mb-1">99.9%</div>
                <div className="text-sm text-muted-foreground">Uptime</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary-glow/20 rounded-2xl blur-xl"></div>
            <div className="relative bg-card p-8 rounded-2xl shadow-lg">
              <h4 className="text-2xl font-bold text-foreground mb-4">Our Mission</h4>
              <p className="text-muted-foreground">
                To empower businesses with innovative digital solutions that drive growth, 
                enhance user experiences, and create lasting value in an ever-evolving digital world.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h4 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h4>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;