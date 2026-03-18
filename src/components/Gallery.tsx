import { useState } from "react";
import { X } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";
const images = [
  { src: "/gallery-1-DkbewnEk.jpg", alt: "Corporate event banquet table setup" },
  { src: "/gallery-2-CaSNwO7i.jpg", alt: "Artisan charcuterie board with figs and cheese" },
  { src: "/gallery-3-C-v538d6.jpg", alt: "Elegant wedding dessert display" },
  { src: "/gallery-4-DweXB_YG.jpg", alt: "Outdoor garden party catering" },
  { src: "/gallery-5-DBuGOn6X.jpg", alt: "Gourmet salmon main course" },
  { src: "/gallery-6-BBPBV8Fw.jpg", alt: "Fresh ingredients and spices" },
];

const Gallery = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="gallery" className="section-padding bg-card">
      <div className="max-w-7xl mx-auto">
        <AnimateOnScroll>
          <div className="text-center mb-16">
            <span className="font-body text-accent text-xs tracking-[0.3em] uppercase">Portfolio</span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mt-4">
              Our Gallery
            </h2>
            <div className="gold-line mt-6" />
          </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {images.map((img, i) => (
            <AnimateOnScroll key={i} delay={i * 100}>
              <button
                onClick={() => setLightbox(i)}
                className="block w-full overflow-hidden group cursor-pointer"
                aria-label={`View ${img.alt}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-48 md:h-64 lg:h-80 object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </button>
            </AnimateOnScroll>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-6 animate-fade-in"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-primary-foreground hover:text-accent transition-colors"
            aria-label="Close lightbox"
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={images[lightbox].src}
            alt={images[lightbox].alt}
            className="max-w-full max-h-[85vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default Gallery;
