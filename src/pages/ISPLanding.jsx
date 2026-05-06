import { 
  Header, 
  HeroSection, 
  ServicesSection, 
  PlansSection, 
  StatsSection, 
  Footer 
} from '../components';
import PromoModal from '../components/PromoModal';
import { usePromoModal } from '../hooks/usePromoModal';

function Home() {
  const { isOpen, closeModal, openModal, resetModal } = usePromoModal();

  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        <HeroSection />
        <ServicesSection />
        <PlansSection />
        <StatsSection />
      </main>
      <Footer />
      
      {/* Modal Promocional */}
      <PromoModal isOpen={isOpen} onClose={closeModal} />
    </div>
  );
}

export default Home;
