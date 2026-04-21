import { Mail, Instagram, Music, Youtube } from 'lucide-react';
import logoImage from '../kyodai-white.png';

export function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="bg-black text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-12 mb-8">
          {/* Column 1: Logo & Contact */}
          <div>
            <img 
              src={logoImage} 
              alt="Kyodai 3D" 
              className="h-16 w-auto mb-6 brightness-0 invert"
            />
            <div className="space-y-4">
              <a
                href="mailto:info@kyodai3d.com"
                className="flex items-center gap-3 text-gray-300 hover:text-[#5B9BD5] transition-colors"
              >
                <Mail className="w-5 h-5" />
                info@kyodai3d.com
              </a>
              
              <div className="flex gap-4 mt-6">
                <a
                  href="https://tiktok.com/@kyodai3d"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-800 hover:bg-[#5B9BD5] hover:text-white rounded-full transition-all"
                >
                  <Music className="w-5 h-5" />
                </a>
                <a
                  href="https://instagram.com/kyodai3d"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-800 hover:bg-[#5B9BD5] hover:text-white rounded-full transition-all"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://youtube.com/@kyodai3d"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-800 hover:bg-[#5B9BD5] hover:text-white rounded-full transition-all"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h3 className="mb-6">Explora</h3>
            <div className="space-y-3">
              <button
                onClick={() => scrollToSection('about')}
                className="block text-gray-300 hover:text-[#5B9BD5] transition-colors"
              >
                Quiénes somos
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="block text-gray-300 hover:text-[#5B9BD5] transition-colors"
              >
                Qué hacemos
              </button>
              <button
                onClick={() => scrollToSection('news')}
                className="block text-gray-300 hover:text-[#5B9BD5] transition-colors"
              >
                Ganadores
              </button>
            </div>
          </div>

          {/* Column 3: Legal */}
          <div>
            <h3 className="mb-6">Legal</h3>
            <div className="space-y-3">
              <a
                href="#"
                className="block text-gray-300 hover:text-[#5B9BD5] transition-colors"
              >
                Términos y Condiciones
              </a>
              <a
                href="#"
                className="block text-gray-300 hover:text-[#5B9BD5] transition-colors"
              >
                Política de Privacidad
              </a>
              <a
                href="#"
                className="block text-gray-300 hover:text-[#5B9BD5] transition-colors"
              >
                Cookies
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 Kyodai 3D. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
