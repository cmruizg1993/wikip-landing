import { useState, useEffect } from 'react';

export function usePromoModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Verificar si el modal ya se mostró en esta sesión
    const hasSeenPromo = sessionStorage.getItem('wikip_promo_seen');
    
    if (!hasSeenPromo) {
      // Mostrar el modal después de 2 segundos
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, []);

  const closeModal = () => {
    setIsOpen(false);
    // Marcar como visto en esta sesión
    sessionStorage.setItem('wikip_promo_seen', 'true');
  };

  const openModal = () => {
    setIsOpen(true);
  };

  return {
    isOpen,
    closeModal,
    openModal
  };
}
