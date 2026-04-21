import { Gift, Video } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface NewsSectionProps {
  modelImage: string;
  projectImage: string;
}

export function NewsSection({ modelImage, projectImage }: NewsSectionProps) {
  return (
    <section id="news" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-black mb-12">Noticias Kyodai</h2>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Card 1: Free Model */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1">
            <div className="relative h-64 overflow-hidden bg-gradient-to-br from-[#5B9BD5]/10 to-gray-50">
              <ImageWithFallback
                src={modelImage}
                alt="Modelo gratis de la semana"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 p-3 bg-[#5B9BD5] rounded-full">
                <Gift className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-black mb-3">¡Modelo Gratis de la Semana!</h3>
              <p className="text-[#333333] mb-4">
                Participa en nuestro sorteo semanal. ¡Descubre cómo!
              </p>
              <a
                href="#"
                className="inline-flex items-center text-[#5B9BD5] hover:underline"
              >
                Ver detalles →
              </a>
            </div>
          </div>

          {/* Card 2: Latest Project */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1">
            <div className="relative h-64 overflow-hidden bg-gradient-to-br from-[#5B9BD5]/10 to-gray-50">
              <ImageWithFallback
                src={projectImage}
                alt="Último proyecto en resina"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 p-3 bg-[#5B9BD5] rounded-full">
                <Video className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-black mb-3">Último Proyecto en Resina: Figura Épica</h3>
              <p className="text-[#333333] mb-4">
                Mira nuestro proceso y resultado final en TikTok/Instagram.
              </p>
              <a
                href="#"
                className="inline-flex items-center text-[#5B9BD5] hover:underline"
              >
                Ver video →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
