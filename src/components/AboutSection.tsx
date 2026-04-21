import { Target, Award, Users, Zap } from 'lucide-react';

export function AboutSection() {
  const features = [
    {
      icon: Target,
      title: 'Precisión Extrema',
      description: 'Capas de 50 micras para detalles increíbles',
    },
    {
      icon: Award,
      title: 'Calidad Premium',
      description: 'Resina de alta calidad y acabados profesionales',
    },
    {
      icon: Users,
      title: 'Equipo Experto',
      description: 'Diseñadores y técnicos especializados',
    },
    {
      icon: Zap,
      title: 'Entrega Rápida',
      description: 'Tiempos de producción optimizados',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-black mb-6">Quiénes Somos</h2>
          <p className="text-[#333333] mb-4">
            Kyodai 3D es tu socio especializado en impresión 3D de resina de alta precisión 
            y modelado 3D profesional. Nos dedicamos a transformar tus ideas en realidad con 
            la tecnología más avanzada del mercado.
          </p>
          <p className="text-[#333333]">
            Con años de experiencia y un equipo apasionado por la innovación, ofrecemos 
            soluciones personalizadas para diseñadores, empresas, artistas y creadores que 
            buscan la máxima calidad en cada detalle.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="text-center p-6 rounded-xl bg-gradient-to-br from-gray-50 to-white hover:from-[#5B9BD5]/5 hover:to-white transition-all group"
              >
                <div className="inline-flex p-4 bg-[#5B9BD5]/10 rounded-full mb-4 group-hover:bg-[#5B9BD5]/20 transition-colors">
                  <Icon className="w-8 h-8 text-[#5B9BD5]" />
                </div>
                <h3 className="text-black mb-2">{feature.title}</h3>
                <p className="text-[#333333] text-sm">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
