const heroBg = "/hero-catering-DUmPZL-g.jpg";

const Hero = () => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      {/* Vignette overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/70" />

      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <div className="w-16 h-px bg-accent mx-auto mb-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }} />
        <h1
          className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold text-primary-foreground leading-tight mb-6 animate-fade-in-up"
          style={{ animationDelay: "0.4s" }}
        >
          Exceptional Catering for
          <br />
          <span className="font-display italic font-normal text-accent-light">Unforgettable Events</span>
        </h1>
        <p
          className="font-body text-primary-foreground/80 text-lg md:text-xl tracking-wide mb-12 animate-fade-in-up"
          style={{ animationDelay: "0.6s" }}
        >
          From intimate gatherings to grand celebrations
        </p>
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
          style={{ animationDelay: "0.8s" }}
        >
          <a
            href="#contact"
            className="px-10 py-4 bg-accent text-primary-foreground font-body text-xs tracking-widest uppercase hover:bg-accent-dark transition-all duration-300"
          >
            Book Your Event
          </a>
          <a
            href="#contact"
            className="px-10 py-4 border border-primary-foreground/40 text-primary-foreground font-body text-xs tracking-widest uppercase hover:bg-primary-foreground/10 transition-all duration-300"
          >
            Get Quote
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: "1.2s" }}>
        <span className="font-body text-primary-foreground/50 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-8 bg-primary-foreground/30" />
      </div>
    </section>
  );
};

export default Hero;
