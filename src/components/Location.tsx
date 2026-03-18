import AnimateOnScroll from "./AnimateOnScroll";

const Location = () => {
  return (
    <section className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <AnimateOnScroll>
          <div className="text-center mb-16">
            <span className="font-body text-accent text-xs tracking-[0.3em] uppercase">Find Us</span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mt-4">
              Our Location
            </h2>
            <div className="gold-line mt-6" />
            <p className="font-body text-muted-foreground mt-6 max-w-lg mx-auto text-sm">
              Based in the heart of the city, we proudly serve events across the entire region.
            </p>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll delay={200}>
          <div className="w-full h-[400px] border border-border overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.9520089234453!2d76.26730637503016!3d9.931233390158655!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b087207a3b6b789%3A0x1e0f0f0f0f0f0f0f!2sKochi%2C%20Kerala!5e0!3m2!1sen!2sin!4v1710000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Sai Lakshmi Catering Location"
            />
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default Location;
