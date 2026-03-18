import { Phone } from "lucide-react";

const FloatingContact = () => {
  return (
    <a
      href="https://wa.me/911234567890"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-accent hover:bg-accent-dark text-primary-foreground rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-105"
      aria-label="Contact us on WhatsApp"
    >
      <Phone className="w-6 h-6" strokeWidth={1.5} />
    </a>
  );
};

export default FloatingContact;
