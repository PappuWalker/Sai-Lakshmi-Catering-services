import { useState, type FormEvent } from "react";
import AnimateOnScroll from "./AnimateOnScroll";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    eventType: "",
    guests: "",
    date: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    toast.success("Thank you! We'll get back to you within 24 hours.");
    setFormData({ name: "", phone: "", eventType: "", guests: "", date: "", message: "" });
  };

  return (
    <section id="contact" className="section-padding bg-secondary">
      <div className="max-w-3xl mx-auto">
        <AnimateOnScroll>
          <div className="text-center mb-16">
            <span className="font-body text-accent text-xs tracking-[0.3em] uppercase">Get In Touch</span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mt-4">
              Request a Quote
            </h2>
            <div className="gold-line mt-6" />
            <p className="font-body text-muted-foreground mt-6 max-w-lg mx-auto text-sm">
              Tell us about your event and we'll craft a tailored proposal just for you.
            </p>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll delay={200}>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              {/* Name */}
              <div className="floating-label-group">
                <input
                  type="text"
                  id="name"
                  placeholder=" "
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-card border border-border font-body text-sm focus:outline-none focus:border-accent transition-colors"
                />
                <label htmlFor="name" className="font-body text-sm">Full Name</label>
              </div>

              {/* Phone */}
              <div className="floating-label-group">
                <input
                  type="tel"
                  id="phone"
                  placeholder=" "
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-card border border-border font-body text-sm focus:outline-none focus:border-accent transition-colors"
                />
                <label htmlFor="phone" className="font-body text-sm">Phone Number</label>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {/* Event Type */}
              <div>
                <select
                  required
                  value={formData.eventType}
                  onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                  className="w-full px-4 py-3 bg-card border border-border font-body text-sm focus:outline-none focus:border-accent transition-colors text-muted-foreground"
                >
                  <option value="" disabled>Event Type</option>
                  <option value="wedding">Wedding</option>
                  <option value="corporate">Corporate Event</option>
                  <option value="private">Private Party</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Number of Guests */}
              <div className="floating-label-group">
                <input
                  type="number"
                  id="guests"
                  placeholder=" "
                  required
                  min="1"
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  className="w-full px-4 py-3 bg-card border border-border font-body text-sm focus:outline-none focus:border-accent transition-colors"
                />
                <label htmlFor="guests" className="font-body text-sm">Number of Guests</label>
              </div>
            </div>

            {/* Date */}
            <div className="floating-label-group">
              <input
                type="date"
                id="date"
                placeholder=" "
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-3 bg-card border border-border font-body text-sm focus:outline-none focus:border-accent transition-colors"
              />
              <label htmlFor="date" className="font-body text-sm">Event Date</label>
            </div>

            {/* Message */}
            <div className="floating-label-group">
              <textarea
                id="message"
                placeholder=" "
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 bg-card border border-border font-body text-sm focus:outline-none focus:border-accent transition-colors resize-none"
              />
              <label htmlFor="message" className="font-body text-sm">Your Message</label>
            </div>

            <div className="text-center pt-4">
              <button
                type="submit"
                className="px-12 py-4 bg-accent text-primary-foreground font-body text-xs tracking-widest uppercase hover:bg-accent-dark transition-all duration-300"
              >
                Get a Quote
              </button>
            </div>
          </form>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default Contact;
