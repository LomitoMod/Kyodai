import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { WhatsAppButton } from './components/WhatsAppButton';
import { AboutSection } from './components/AboutSection';
import { NewsSection } from './components/NewsSection';
import { ServicesSection } from './components/ServicesSection';
import { CompaniesSection } from './components/CompaniesSection';
import { Footer } from './components/Footer';

export default function App() {
  // Carousel images for Hero Section
  const heroImages = [
    '../Fotos/Sister_Warhammer_40k.jpg',
    '../Fotos/Tetoris.jpg',
    'https://images.unsplash.com/photo-1756723903175-dee815f89475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMHByaW50ZWQlMjBtaW5pYXR1cmV8ZW58MXx8fHwxNzYxMjc1NDQ0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1722089105765-5489d688b2f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXRhaWxlZCUyMHNjdWxwdHVyZXxlbnwxfHx8fDE3NjEyNzU0NDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1586868538513-51335a0c5337?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMHByb3RvdHlwZSUyMGRlc2lnbnxlbnwxfHx8fDE3NjEyNzU0NDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1760446410471-5621d874a4a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMHByaW50ZWQlMjBmaWd1cmluZXxlbnwxfHx8fDE3NjEzNDg0MTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    'https://images.unsplash.com/photo-1589375769589-dd309bab3556?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNpbiUyMDNEJTIwcHJpbnQlMjBkZXRhaWx8ZW58MXx8fHwxNzYxMzQ4NDE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Fixed Header */}
      <Header />

      {/* Main Content */}
      <main className="pt-16">
        {/* Hero Section with Carousel */}
        <HeroSection images={heroImages} />

        {/* About Section */}
        <AboutSection />

        {/* News Section */}
        <NewsSection
          modelImage="https://images.unsplash.com/photo-1756723903175-dee815f89475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMHByaW50ZWQlMjBtaW5pYXR1cmV8ZW58MXx8fHwxNzYxMjc1NDQ0fDA&ixlib=rb-4.1.0&q=80&w=1080"
          projectImage="https://images.unsplash.com/photo-1722089105765-5489d688b2f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXRhaWxlZCUyMHNjdWxwdHVyZXxlbnwxfHx8fDE3NjEyNzU0NDV8MA&ixlib=rb-4.1.0&q=80&w=1080"
        />

        {/* Services Section */}
        <ServicesSection
          printingImage="https://images.unsplash.com/photo-1682687757054-606a23469657?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMHByaW50aW5nJTIwcmVzaW4lMjBtb2RlbHxlbnwxfHx8fDE3NjEyNzU0NDR8MA&ixlib=rb-4.1.0&q=80&w=1080"
          modelingImage="https://images.unsplash.com/photo-1633378404144-b806a4da17d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMG1vZGVsaW5nJTIwY29tcHV0ZXJ8ZW58MXx8fHwxNzYxMjc1NDQ1fDA&ixlib=rb-4.1.0&q=80&w=1080"
        />

        {/* Companies Section */}
        <CompaniesSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* WhatsApp Floating Button */}
      <WhatsAppButton />
    </div>
  );
}
