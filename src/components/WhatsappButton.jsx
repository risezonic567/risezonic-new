import { MessageCircle } from 'lucide-react'

export default function WhatsappButton() {
  return (
    <a className="fixed bottom-4 right-4 z-20 grid size-12 place-items-center rounded-full bg-whatsapp text-cream shadow-lg transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream sm:bottom-6 sm:right-6 sm:size-14" href="https://wa.me/919711110975" target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp">
      <MessageCircle size={23} strokeWidth={2.1} />
    </a>
  )
}
