import { MessageSquare, BookOpen, ChefHat, Truck, Sparkles } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const steps = [
  { icon: MessageSquare, number: "01", title: "Consultation", description: "We discuss your vision, preferences, and event details." },
  { icon: BookOpen, number: "02", title: "Menu Planning", description: "Our chefs craft a bespoke menu tailored to your taste." },
  { icon: ChefHat, number: "03", title: "Preparation", description: "Fresh ingredients, expertly prepared in our certified kitchen." },
  { icon: Truck, number: "04", title: "Delivery & Setup", description: "Seamless logistics and elegant presentation at your venue." },
  { icon: Sparkles, number: "05", title: "Event Execution", description: "Professional service that lets you enjoy every moment." },
];

const Process = () => {
  return (
    <section id="process" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <AnimateOnScroll>
          <div className="text-center mb-20">
            <span className="font-body text-accent text-xs tracking-[0.3em] uppercase">How It Works</span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mt-4 mb-4">
              Our Process
            </h2>
            <div className="gold-line mt-6" />
          </div>
        </AnimateOnScroll>

        {/* Desktop timeline */}
        <div className="hidden lg:block relative">
          {/* Gold line */}
          <div className="absolute top-8 left-0 right-0 h-px bg-border" />
          <div className="grid grid-cols-5 gap-6">
            {steps.map((step, i) => (
              <AnimateOnScroll key={step.number} delay={i * 150}>
                <div className="relative text-center pt-16">
                  {/* Node */}
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                    <span className="font-body text-[10px] text-primary-foreground font-semibold">{step.number}</span>
                  </div>
                  <step.icon className="w-6 h-6 text-accent mx-auto mb-4" strokeWidth={1.5} />
                  <h3 className="font-display text-base font-semibold mb-2">{step.title}</h3>
                  <p className="font-body text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>

        {/* Mobile steps */}
        <div className="lg:hidden space-y-8">
          {steps.map((step, i) => (
            <AnimateOnScroll key={step.number} delay={i * 100}>
              <div className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                  <span className="font-body text-xs text-primary-foreground font-semibold">{step.number}</span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold mb-1">{step.title}</h3>
                  <p className="font-body text-sm text-muted-foreground">{step.description}</p>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
