import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { 
  MapPin, 
  Phone, 
  Mail, 
  ArrowUp,
  Github,
  Linkedin,
  Twitter,
  Facebook
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { label: "About Us", href: "#about" },
      { label: "Our Team", href: "#team" },
      { label: "Careers", href: "#careers" },
      { label: "Press", href: "#press" }
    ],
    services: [
      { label: "Web Development", href: "#web-dev" },
      { label: "Mobile Apps", href: "#mobile" },
      { label: "AI Solutions", href: "#ai" },
      { label: "Consulting", href: "#consulting" }
    ]
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-hero-bg text-hero-foreground">
      
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="text-2xl font-bold text-primary-glow mb-4">
              YourCompany
            </div>
            <p className="text-hero-foreground/80 mb-6 max-w-sm">
              Transforming ideas into digital excellence through innovative solutions 
              and cutting-edge technology. Your trusted partner in digital transformation.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center text-hero-foreground/80">
                <MapPin className="h-4 w-4 mr-3 flex-shrink-0" />
                <span className="text-sm">123 Business District, Tech City, TC 12345</span>
              </div>
              <div className="flex items-center text-hero-foreground/80">
                <Phone className="h-4 w-4 mr-3 flex-shrink-0" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center text-hero-foreground/80">
                <Mail className="h-4 w-4 mr-3 flex-shrink-0" />
                <span className="text-sm">hello@yourcompany.com</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          <div>
            <h4 className="font-semibold text-hero-foreground mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-hero-foreground/80 hover:text-primary-glow transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-hero-foreground mb-4">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-hero-foreground/80 hover:text-primary-glow transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-hero-foreground/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-hero-foreground/80 text-sm mb-4 md:mb-0">
              © {currentYear} YourCompany. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6">
              {/* Social Media */}
              <div className="flex space-x-4">
                <Button variant="ghost" size="sm" className="text-hero-foreground/80 hover:text-primary-glow">
                  <Github className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="text-hero-foreground/80 hover:text-primary-glow">
                  <Linkedin className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="text-hero-foreground/80 hover:text-primary-glow">
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="text-hero-foreground/80 hover:text-primary-glow">
                  <Facebook className="h-4 w-4" />
                </Button>
              </div>

              {/* Scroll to Top */}
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={scrollToTop}
                className="text-hero-foreground/80 hover:text-primary-glow"
              >
                <ArrowUp className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;