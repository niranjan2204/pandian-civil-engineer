import { Phone, MessageCircle } from 'lucide-react';

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      {/* WhatsApp */}
      <a
        href="https://wa.me/919488122397?text=Hello%20Mr.%20Pandian,%20I%20would%20like%20to%20discuss%20a%20civil%20engineering%20project."
        target="_blank"
        rel="noopener noreferrer"
        className="group relative w-14 h-14 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-green-500/40"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 text-white" />
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20" />
        {/* Tooltip */}
        <span className="absolute right-[68px] bg-navy-900 text-white text-xs font-semibold px-4 py-2 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-xl group-hover:translate-x-0 translate-x-2">
          WhatsApp Us
          <span className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 bg-navy-900 rotate-45" />
        </span>
      </a>

      {/* Call */}
      <a
        href="tel:+919488122397"
        className="group relative w-14 h-14 bg-gold-500 hover:bg-gold-400 rounded-full flex items-center justify-center shadow-lg shadow-gold-500/30 transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-gold-500/40"
        aria-label="Call 94881 22397"
      >
        <Phone className="w-6 h-6 text-navy-900" />
        {/* Tooltip */}
        <span className="absolute right-[68px] bg-navy-900 text-white text-xs font-semibold px-4 py-2 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-xl group-hover:translate-x-0 translate-x-2">
          Call Now
          <span className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 bg-navy-900 rotate-45" />
        </span>
      </a>
    </div>
  );
}
