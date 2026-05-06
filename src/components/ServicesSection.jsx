import { 
  WifiIcon, 
  ShieldCheckIcon, 
  ClockIcon, 
  DevicePhoneMobileIcon,
  TvIcon,
  CloudIcon 
} from '@heroicons/react/24/outline';

function ServicesSection() {
  const services = [
    {
      icon: WifiIcon,
      title: 'Internet Ultra Rápido',
      description: 'Velocidades desde 100 Mbps hasta 1000 Mbps para streaming, gaming y trabajo sin interrupciones.',
      color: 'text-brand-electric-blue'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Conexión Segura',
      description: 'Protección avanzada contra amenazas cibernéticas con firewall incluido y monitoreo 24/7.',
      color: 'text-green-500'
    },
    {
      icon: ClockIcon,
      title: 'Soporte 24/7',
      description: 'Asistencia técnica especializada disponible las 24 horas, los 7 días de la semana.',
      color: 'text-brand-sky'
    },
    {
      icon: DevicePhoneMobileIcon,
      title: 'WiFi Mesh Incluido',
      description: 'Router de última generación con tecnología mesh para cobertura total en tu hogar.',
      color: 'text-purple-500'
    },
    {
      icon: TvIcon,
      title: 'TV HD Opcional',
      description: 'Acceso a más de 200 canales en alta definición y plataformas de streaming premium.',
      color: 'text-red-500'
    },
    {
      icon: CloudIcon,
      title: 'Almacenamiento Cloud',
      description: 'Backup automático en la nube con 1TB de almacenamiento gratuito incluido.',
      color: 'text-indigo-500'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Servicios de
            <span className="text-brand-electric-blue"> Calidad Premium</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ofrecemos una gama completa de servicios de telecomunicaciones 
            diseñados para satisfacer todas tus necesidades digitales.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-8 shadow-lg card-hover"
            >
              <div className="flex items-center justify-center w-16 h-16 mb-6 mx-auto">
                <service.icon className={`w-12 h-12 ${service.color}`} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
                {service.title}
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-xl max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              ¿Listo para la mejor experiencia de internet?
            </h3>
            <p className="text-xl text-gray-600 mb-8">
              Únete a miles de familias que ya disfrutan de nuestra tecnología de vanguardia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#plans" className="btn">
                Conocer Planes
              </a>
              <a 
                href="https://wa.me/5930997945169?text=Quiero%20más%20información%20sobre%20los%20servicios"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                Consultar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
