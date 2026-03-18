import AnimateOnScroll from "./AnimateOnScroll";
const chefImg = "/chef-kitchen-BrIIdOMF.jpg";

const About = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image */}
          <AnimateOnScroll>
            <div className="relative">
              <img
                src={chefImg}
                alt="Professional chef carefully plating gourmet cuisine"
                className="w-full h-[500px] object-cover"
                loading="lazy"
              />
              <div className="absolute -bottom-6 -right-6 bg-accent text-primary-foreground px-8 py-6 hidden md:block">
                <span className="font-display text-4xl font-semibold block">15+</span>
                <span className="font-body text-xs tracking-widest uppercase">Years of Excellence</span>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Text */}
          <AnimateOnScroll delay={200}>
            <div>
              <span className="font-body text-accent text-xs tracking-[0.3em] uppercase">Our Story</span>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mt-4 mb-6 leading-tight">
                A Legacy of
                <br />
                <span className="italic font-normal">Culinary Excellence</span>
              </h2>
              <div className="w-16 h-px bg-accent mb-8" />
              <p className="font-body text-muted-foreground leading-relaxed mb-6 tracking-tight">
                Sai Lakshmi Catering was born from a passion for bringing people together through exceptional food.
                For over 15 years, we have been crafting memorable dining experiences that elevate every
                occasion — from intimate family celebrations to grand corporate galas.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-8 tracking-tight">
                Our team of award-winning chefs combines time-honoured techniques with innovative
                culinary artistry, ensuring every plate tells a story of quality, care, and dedication.
              </p>
              <div className="grid grid-cols-3 gap-6 pt-4 border-t border-border">
                <div>
                  <span className="font-display text-2xl font-semibold text-accent">500+</span>
                  <p className="font-body text-xs text-muted-foreground tracking-wider uppercase mt-1">Events Served</p>
                </div>
                <div>
                  <span className="font-display text-2xl font-semibold text-accent">12</span>
                  <p className="font-body text-xs text-muted-foreground tracking-wider uppercase mt-1">Expert Chefs</p>
                </div>
                <div>
                  <span className="font-display text-2xl font-semibold text-accent">100%</span>
                  <p className="font-body text-xs text-muted-foreground tracking-wider uppercase mt-1">Fresh Sourced</p>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
};

export default About;
