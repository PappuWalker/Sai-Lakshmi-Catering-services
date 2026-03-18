import { Heart, Building2, PartyPopper, UtensilsCrossed } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const services = [
  {
    icon: Heart,
    title: "Wedding Catering",
    description: "Create the wedding feast of your dreams with bespoke menus tailored to your special day.",
  },
  {
    icon: Building2,
    title: "Corporate Catering",
    description: "Impress clients and colleagues with refined dining experiences for meetings, launches, and galas.",
  },
  {
    icon: PartyPopper,
    title: "Private Events",
    description: "From birthday celebrations to anniversary dinners, we bring elegance to every private gathering.",
  },
  {
    icon: UtensilsCrossed,
    title: "Custom Menus",
    description: "Work directly with our chefs to design a completely bespoke menu for any occasion.",
  },
];

const Services = () => {
  return (
    <section id="services" className="section-padding bg-card">
      <div className="max-w-7xl mx-auto">
        <AnimateOnScroll>
          <div className="text-center mb-20">
            <span className="font-body text-accent text-xs tracking-[0.3em] uppercase">What We Offer</span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mt-4 mb-4">
              Our Services
            </h2>
            <div className="gold-line mt-6" />
          </div>
        </AnimateOnScroll>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <AnimateOnScroll key={service.title} delay={i * 150}>
              <div className="group bg-background border border-border p-8 text-center transition-all duration-500 hover:border-b-accent hover:border-b-2 hover:shadow-lg">
                <div className="w-14 h-14 mx-auto mb-6 flex items-center justify-center">
                  <service.icon className="w-7 h-7 text-accent transition-transform duration-300 group-hover:scale-110" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-lg font-semibold mb-3">{service.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed tracking-tight">
                  {service.description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
