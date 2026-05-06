import { CheckIcon } from '@heroicons/react/24/solid';

function PlansSection() {
  const plans = [
    {
      id: 1,
      name: 'Plan Wikip Star',
      speed: '100 Mbps',
      price: '$16.99',
      image: '/wikip-assets/plans/1.jpg',
      features: [
        'Velocidad de descarga 100 Mbps',
        'Velocidad de subida 100 Mbps',
        'WiFi Router incluido',
        'Soporte 24/7',
        'Instalación gratuita',
      ],
      popular: false
    },
    {
      id: 2,
      name: 'Plan Wikip Basic',
      speed: '250 Mbps',
      price: '$20.30',
      image: '/wikip-assets/plans/2.jpg',
      features: [
        'Velocidad de descarga 250 Mbps',
        'Velocidad de subida 250 Mbps',
        'WiFi Router incluido',
        'Soporte técnico prioritario',
        'Instalación gratuita'
      ],
      popular: true
    },
    {
      id: 3,
      name: 'Plan Wikip Home',
      speed: '350 Mbps',
      price: '$22.79',
      image: '/wikip-assets/plans/3.jpg',
      features: [
        'Velocidad de descarga 350 Mbps',
        'Velocidad de subida 350 Mbps',
        'WiFi Router incluido',
        'Soporte técnico VIP',
        'Instalación gratuita'
      ],
      popular: false
    },
    {
      id: 4,
      name: 'Plan Wikip Family',
      speed: '450 Mbps',
      price: '$24.99',
      image: '/wikip-assets/plans/4.jpg',
      features: [
        'Velocidad de descarga 450 Mbps',
        'Velocidad de subida 450 Mbps',
        'WiFi Router incluido',
        'SLA del 99.9%',
        'Soporte VIP',
        'Instalación gratuita'
      ],
      popular: false
    },
    {
      id: 5,
      name: 'Plan Wikip TV',
      speed: '200 Mbps',
      price: '$23.99',
      image: '/wikip-assets/plans/5.jpg',
      features: [
        'Velocidad de descarga 200 Mbps',
        'Velocidad de subida 200 Mbps',
        'WiFi Router incluido',
        '+50 canales de TV con ZAPPING',
        'Soporte prioritario',
        'Instalación gratuita'
      ],
      popular: false
    },
    {
      id: 6,
      name: 'Plan Wikip Plus',
      speed: '600 Mbps',
      price: '$34.99',
      image: '/wikip-assets/plans/6.jpg',
      features: [
        'Velocidad de descarga 600 Mbps',
        'Velocidad de subida 600 Mbps',
        'Router WiFi incluido',
        'Soporte técnico extendido',
        'Instalación gratuita'
      ],
      popular: false
    }
  ];

  const handleWhatsAppClick = (plan) => {
    const message = `Hola! Me interesa el ${plan.name} de ${plan.speed} por ${plan.price}/mes. ¿Podrían darme más información?`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/5930997945169?text=${encodedMessage}`, '_blank');
  };

  return (
    <section id="plans" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Planes Diseñados
            <span className="text-brand-electric-blue"> Para Ti</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Encuentra el plan perfecto que se adapte a tus necesidades y presupuesto. 
            Todos incluyen instalación gratuita y soporte técnico especializado.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div 
              key={plan.id}
              className={`relative bg-white rounded-2xl shadow-xl card-hover overflow-hidden ${
                plan.popular ? 'border-2 border-brand-sky' : 'border border-gray-200'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-brand-sky text-white px-6 py-2 rounded-full text-sm font-semibold">
                    Más Popular
                  </span>
                </div>
              )}

              {/* Plan Image */}
              <div className="h-100 overflow-hidden">
                <img
                  src={plan.image}
                  alt={plan.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Plan Content */}
              <div className="p-8">
                {/*
                Plan Title and Price 
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <div className="text-4xl font-bold text-brand-electric-blue mb-2">
                    {plan.price}
                    <span className="text-lg text-gray-500 font-normal">/mes</span>
                  </div>
                  <p className="text-xl text-brand-sky font-semibold">
                    {plan.speed}
                  </p>
                </div>
                */}
                

                {/* Features List */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  onClick={() => handleWhatsAppClick(plan)}
                  className={`w-full py-4 px-6 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                    plan.popular
                      ? 'bg-brand-sky text-white hover:bg-blue-400'
                      : 'bg-brand-electric-blue text-white hover:bg-blue-800'
                  }`}
                >
                  <svg className="w-5 h-5 inline-block mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.306"/>
                  </svg>
                  Contratar por WhatsApp
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              ¿Necesitas algo personalizado?
            </h3>
            <p className="text-lg text-gray-600 mb-6">
              Contáctanos para crear un plan a medida según tus necesidades específicas.
            </p>
            <a
              href="https://wa.me/5930997945169?text=Necesito%20un%20plan%20personalizado"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Solicitar Plan Personalizado
            </a>
          </div>
        </div>

        {/* Plans and Promotions Table */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              PLANES Y PROMOCIONES
            </h3>
            <p className="text-lg text-brand-electric-blue font-semibold">
              AÑO 2025
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Documento notificado No.
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Fecha de notificación
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Tipo de documento
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <a
                        href="/wikip-assets/documents/TARIFARIO_WIKIP_JUNIO_2025.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-electric-blue hover:text-brand-sky font-medium underline"
                      >
                        TARIFARIO_WIKIP_JUNIO_2025
                      </a>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-900">
                      30 DE JUNIO DEL 2025
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-900">
                      Planes
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PlansSection;
