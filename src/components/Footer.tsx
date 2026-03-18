import { Phone, Mail, MapPin, Instagram, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        <div className="grid md:grid-cols-3 gap-12 lg:gap-20">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl font-semibold mb-4">Sai Lakshmi Catering</h3>
            <p className="font-body text-sm text-primary-foreground/60 leading-relaxed mb-6">
              Crafting unforgettable culinary experiences for over 15 years. Premium catering for every occasion.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-9 h-9 border border-primary-foreground/20 flex items-center justify-center hover:border-accent hover:text-accent transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <a href="#" className="w-9 h-9 border border-primary-foreground/20 flex items-center justify-center hover:border-accent hover:text-accent transition-colors" aria-label="Facebook">
                <Facebook className="w-4 h-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body text-xs tracking-[0.3em] uppercase text-accent mb-6">Quick Links</h4>
            <nav className="space-y-3">
              {["About", "Services", "Gallery", "Testimonials", "Contact"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="block font-body text-sm text-primary-foreground/60 hover:text-accent transition-colors"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body text-xs tracking-[0.3em] uppercase text-accent mb-6">Contact</h4>
            <div className="space-y-4">
              <a href="tel:+911234567890" className="flex items-center gap-3 font-body text-sm text-primary-foreground/60 hover:text-accent transition-colors">
                <Phone className="w-4 h-4 text-accent" strokeWidth={1.5} />
                +91 123 456 7890
              </a>
              <a href="mailto:hello@sailakshmicatering.com" className="flex items-center gap-3 font-body text-sm text-primary-foreground/60 hover:text-accent transition-colors">
                <Mail className="w-4 h-4 text-accent" strokeWidth={1.5} />
                hello@sailakshmicatering.com
              </a>
              <div className="flex items-start gap-3 font-body text-sm text-primary-foreground/60">
                <MapPin className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                123 Culinary Lane, Kochi, Kerala, India
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-16 pt-8 text-center">
          <p className="font-body text-xs text-primary-foreground/40 tracking-wider">
            © {new Date().getFullYear()} Sai Lakshmi Catering. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
