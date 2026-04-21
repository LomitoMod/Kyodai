import { Printer, Boxes } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from '../components/figma/imageWithFallback';

interface ServicesSectionProps {
  printingImage: string;
  modelingImage: string;
}

export function ServicesSection({ printingImage, modelingImage }: ServicesSectionProps) {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-4">
          <h2 className="text-black mb-2">Impresión 3D de Élite y Modelado Experto</h2>
          <p className="text-[#5B9BD5]">Precisión Kyodai: 50 Micras en Resina.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto mt-12">
          {/* Service 1: Impresión 3D */}
          <div className="group">
            <div className="relative overflow-hidden rounded-2xl mb-6 shadow-xl">
              <ImageWithFallback
                src={printingImage}
                alt="Impresión 3D en resina"
                className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-4 left-4 p-3 bg-[#5B9BD5] rounded-full">
                <Printer className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-black mb-3">Impresión 3D en Resina</h3>
            <p className="text-[#333333] mb-4">
              Modelos detallados con capas de 50 micras. Ideal para prototipos, figuras y joyería.
              Nuestra tecnología de última generación garantiza acabados perfectos y detalles increíbles.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-[#5B9BD5]/10 text-[#5B9BD5] rounded-full text-sm">
                50 micras
              </span>
              <span className="px-3 py-1 bg-[#5B9BD5]/10 text-[#5B9BD5] rounded-full text-sm">
                Alta precisión
              </span>
              <span className="px-3 py-1 bg-[#5B9BD5]/10 text-[#5B9BD5] rounded-full text-sm">
                Acabado profesional
              </span>
            </div>
          </div>

          {/* Service 2: Modelado 3D */}
          <div className="group">
            <div className="relative overflow-hidden rounded-2xl mb-6 shadow-xl">
              <ImageWithFallback
                src={modelingImage}
                alt="Modelado 3D personalizado"
                className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-4 left-4 p-3 bg-[#5B9BD5] rounded-full">
                <Boxes className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-black mb-3">Modelado 3D Personalizado</h3>
            <p className="text-[#333333] mb-4">
              Desde cero o optimizando tus archivos. Haz realidad cualquier diseño.
              Nuestro equipo de expertos transforma tus ideas en modelos 3D listos para imprimir.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-[#5B9BD5]/10 text-[#5B9BD5] rounded-full text-sm">
                Diseño personalizado
              </span>
              <span className="px-3 py-1 bg-[#5B9BD5]/10 text-[#5B9BD5] rounded-full text-sm">
                Optimización
              </span>
              <span className="px-3 py-1 bg-[#5B9BD5]/10 text-[#5B9BD5] rounded-full text-sm">
                Expertos
              </span>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <Button
            onClick={scrollToContact}
            className="bg-[#5B9BD5] hover:bg-[#4A8BC4] text-white px-8 py-6"
            style={{
              boxShadow: '0 0 20px rgba(91, 155, 213, 0.3)',
            }}
          >
            Solicita tu Modelado o Impresión
          </Button>
        </div>
      </div>
    </section>
  );
}
