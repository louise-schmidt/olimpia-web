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
      
    </footer>
  );
};

export default Footer;