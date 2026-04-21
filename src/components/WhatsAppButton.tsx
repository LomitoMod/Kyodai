import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';

export function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Format the WhatsApp message
    const whatsappMessage = `Hola, soy ${name}.\n\n${message}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // Replace with actual WhatsApp number
    const phoneNumber = '906285284'; // Replace with Kyodai 3D's WhatsApp number
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Reset form
    setName('');
    setMessage('');
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 p-4 bg-[#25D366] hover:bg-[#20BA5A] rounded-full shadow-2xl transition-all hover:scale-110"
        style={{
          boxShadow: '0 0 30px rgba(37, 211, 102, 0.5)',
        }}
      >
        <MessageCircle className="w-8 h-8 text-white" />
      </button>

      {/* Chat Widget Popup */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-[380px] bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="bg-[#5B9BD5] p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-full">
                <MessageCircle className="w-6 h-6 text-[#5B9BD5]" />
              </div>
              <div>
                <h3 className="text-white">Contáctanos</h3>
                <p className="text-white/80 text-sm">Estamos aquí para ayudarte</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-white/20 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <Label htmlFor="name" className="text-black mb-2 block">
                Nombres y Apellidos
              </Label>
              <Input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej: Juan Pérez"
                required
                className="w-full"
              />
            </div>

            <div>
              <Label htmlFor="message" className="text-black mb-2 block">
                Tu Consulta
              </Label>
              <Textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Escribe tu consulta aquí..."
                required
                className="w-full min-h-[120px] resize-none"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-[#5B9BD5] hover:bg-[#4A8BC4] text-white"
            >
              Contactar Asesor
            </Button>
          </form>
        </div>
      )}

      {/* Backdrop */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/20"
        />
      )}
    </>
  );
}
