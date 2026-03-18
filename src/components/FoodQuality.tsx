import { Leaf, ShieldCheck, Award } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";
const foodSpread = "/food-spread-ZaZka34-.jpg";

const qualities = [
  { icon: Leaf, title: "Fresh Ingredients", description: "Locally sourced, seasonal produce for maximum flavour and nutrition." },
  { icon: ShieldCheck, title: "Certified Kitchen Standards", description: "HACCP-certified facilities with rigorous hygiene protocols." },
  { icon: Award, title: "Experienced Chefs", description: "Award-winning culinary team with decades of combined expertise." },
];

const FoodQuality = () => {
  return (
    <section className="section-padding bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          <AnimateOnScroll delay={100}>
            <div>
              <span className="font-body text-accent text-xs tracking-[0.3em] uppercase">Our Promise</span>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mt-4 mb-6 leading-tight">
                Uncompromising
                <br />
                <span className="italic font-normal">Quality</span>
              </h2>
              <div className="w-16 h-px bg-accent mb-8" />
              <p className="font-body text-muted-foreground leading-relaxed mb-10 tracking-tight">
                Every dish that leaves our kitchen is a testament to our commitment to excellence.
                We believe that exceptional food starts with exceptional ingredients, handled by exceptional people.
              </p>
              <div className="space-y-6">
                {qualities.map((q) => (
                  <div key={q.title} className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center border border-accent">
                      <q.icon className="w-5 h-5 text-accent" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h4 className="font-display text-sm font-semibold mb-1">{q.title}</h4>
                      <p className="font-body text-sm text-muted-foreground">{q.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={300}>
            <img
              src={foodSpread}
              alt="Beautifully plated gourmet dishes showcasing fresh ingredients"
              className="w-full h-[500px] object-cover"
              loading="lazy"
            />
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
};

export default FoodQuality;
