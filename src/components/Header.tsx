import { useState } from 'react';
import { Button } from './ui/button';
import { ChevronDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import logoImage from '../kyodai-white.png';

export function Header() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 py-2">
        <nav className="flex items-center justify-center gap-6">
          {/* Left Navigation */}
          <button
            onClick={() => scrollToSection('about')}
            className="text-black hover:text-[#5B9BD5] transition-colors"
          >
            Quiénes somos
          </button>
          
          <button
            onClick={() => scrollToSection('services')}
            className="text-black hover:text-[#5B9BD5] transition-colors"
          >
            Qué hacemos
          </button>

          {/* Logo - Center */}
          <div className="mx-8">
            <img 
              src={logoImage} 
              alt="Kyodai 3D" 
              className="h-20 w-auto"
            />
          </div>
          
          {/* Right Navigation */}
          <DropdownMenu open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
            <DropdownMenuTrigger className="flex items-center gap-1 text-black hover:text-[#5B9BD5] transition-colors">
              Ganadores
              <ChevronDown className="w-4 h-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => scrollToSection('news')}>
                Ver Ganadores de la Semana
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => scrollToSection('news')}>
                Historial de Ganadores
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <Button
            onClick={() => scrollToSection('contact')}
            className="bg-[#6B7280] hover:bg-[#4B5563] text-white"
          >
            Cotiza aquí
          </Button>
        </nav>
      </div>
    </header>
  );
}
