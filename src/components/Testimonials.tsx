import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const testimonials = [
  {
    name: "Priya & Anand",
    event: "Wedding Reception",
    rating: 5,
    text: "Sai Lakshmi Catering made our wedding reception absolutely magical. The food was exquisite, the presentation was stunning, and their team was incredibly professional. Our guests are still talking about it!",
  },
  {
    name: "Rajesh Kumar",
    event: "Corporate Gala",
    rating: 5,
    text: "We've used Sai Lakshmi Catering for three consecutive annual galas now. Their consistency, attention to detail, and ability to handle large-scale events is simply unmatched. A true partner in our success.",
  },
  {
    name: "Meera Nair",
    event: "Birthday Celebration",
    rating: 5,
    text: "From the initial consultation to the last plate served, everything was perfect. The custom menu they designed for my 50th birthday was a beautiful reflection of my favourite flavours. Highly recommend!",
  },
  {
    name: "David & Sarah",
    event: "Engagement Party",
    rating: 5,
    text: "The team at Sai Lakshmi Catering went above and beyond for our engagement party. The food was not only delicious but looked like works of art. They made our special evening truly unforgettable.",
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  const t = testimonials[current];

  return (
    <section id="testimonials" className="section-padding bg-background">
      <div className="max-w-4xl mx-auto">
        <AnimateOnScroll>
          <div className="text-center mb-16">
            <span className="font-body text-accent text-xs tracking-[0.3em] uppercase">Testimonials</span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mt-4">
              What Our Clients Say
            </h2>
            <div className="gold-line mt-6" />
          </div>
        </AnimateOnScroll>

        <div className="text-center">
          <div className="flex items-center justify-center gap-1 mb-6">
            {Array.from({ length: t.rating }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-accent text-accent" />
            ))}
          </div>
          <blockquote className="font-display text-xl md:text-2xl italic font-normal leading-relaxed mb-8 text-foreground/90 min-h-[120px]">
            "{t.text}"
          </blockquote>
          <div className="mb-8">
            <p className="font-body text-sm font-semibold tracking-wider uppercase">{t.name}</p>
            <p className="font-body text-xs text-muted-foreground tracking-wider mt-1">{t.event}</p>
          </div>

          <div className="flex items-center justify-center gap-6">
            <button
              onClick={prev}
              className="w-10 h-10 border border-border flex items-center justify-center hover:border-accent transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i === current ? "bg-accent" : "bg-border"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 border border-border flex items-center justify-center hover:border-accent transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
