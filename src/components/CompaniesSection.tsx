import { Building2 } from 'lucide-react';

export function CompaniesSection() {
  // Placeholder company logos - in production, these would be actual company logos
  const companies = [
    { name: 'TechCorp', initial: 'TC' },
    { name: 'InnovateLab', initial: 'IL' },
    { name: 'DesignHub', initial: 'DH' },
    { name: 'ProtoWorks', initial: 'PW' },
    { name: 'CreativeStudio', initial: 'CS' },
    { name: 'FutureTech', initial: 'FT' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-black mb-12">Trabajamos Con</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 max-w-6xl mx-auto">
          {companies.map((company, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all group cursor-pointer"
              style={{ filter: 'grayscale(1)' }}
            >
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-3 bg-gradient-to-br from-gray-400 to-gray-500 rounded-lg flex items-center justify-center group-hover:from-[#5B9BD5] group-hover:to-[#4A8BC4] transition-all">
                  <span className="text-white opacity-80 group-hover:opacity-100">
                    {company.initial}
                  </span>
                </div>
                <p className="text-gray-600 text-sm group-hover:text-gray-800">
                  {company.name}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-[#333333] max-w-2xl mx-auto">
            Confiamos en la calidad de nuestro trabajo y nos enorgullece colaborar con empresas 
            líderes en diversas industrias, desde tecnología hasta diseño y manufactura.
          </p>
        </div>
      </div>
    </section>
  );
}
