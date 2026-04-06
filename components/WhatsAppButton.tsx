import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <a href="https://wa.me/33752561863" target="_blank" rel="noopener noreferrer" className="fixed bottom-8 right-8 z-[60] w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center hover:brightness-110 transition-all duration-300 shadow-[0_24px_48px_rgba(0,0,0,0.4)]">
      <MessageCircle size={24} strokeWidth={1.5} />
    </a>
  );
}
