import useCountUp from '../hooks/useCountUp';

function StatsSection() {
  const [happyCustomers, customersRef] = useCountUp(15000);
  const [citiesCovered, citiesRef] = useCountUp(50);
  const [avgSpeed, speedRef] = useCountUp(400);
  const [uptime, uptimeRef] = useCountUp(99);

  const stats = [
    {
      value: happyCustomers.toLocaleString(),
      suffix: '+',
      label: 'Clientes Satisfechos',
      description: 'Familias conectadas',
      icon: '😊',
      ref: customersRef
    },
    {
      value: citiesCovered,
      suffix: '',
      label: 'Ciudades Cubiertas',
      description: 'A nivel nacional',
      icon: '🏙️',
      ref: citiesRef
    },
    {
      value: avgSpeed,
      suffix: ' Mbps',
      label: 'Velocidad Promedio',
      description: 'En toda nuestra red',
      icon: '⚡',
      ref: speedRef
    },
    {
      value: uptime,
      suffix: '.9%',
      label: 'Tiempo de Actividad',
      description: 'Disponibilidad garantizada',
      icon: '🔒',
      ref: uptimeRef
    }
  ];

  return (
    <section className="py-20 gradient-bg relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Números que nos
            <span className="text-yellow-300"> Respaldan</span>
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Más de una década brindando el mejor servicio de internet. 
            Estos números reflejan nuestro compromiso con la excelencia.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              ref={stat.ref}
              className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-8 card-hover"
            >
              {/* Icon */}
              <div className="text-6xl mb-4">
                {stat.icon}
              </div>
              
              {/* Number */}
              <div className="text-4xl md:text-5xl font-bold text-white mb-2 counter">
                {stat.value}{stat.suffix}
              </div>
              
              {/* Label */}
              <h3 className="text-xl font-semibold text-yellow-300 mb-2">
                {stat.label}
              </h3>
              
              {/* Description */}
              <p className="text-blue-100">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Testimonial Section */}
        <div className="mt-20">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 text-center">
            <div className="max-w-4xl mx-auto">
              <div className="text-6xl mb-6">💬</div>
              <blockquote className="text-2xl md:text-3xl font-medium text-white mb-8 leading-relaxed">
                "Desde que contratamos Wikip Internet, nuestra productividad en el trabajo 
                desde casa se incrementó significativamente. La velocidad es excepcional 
                y nunca hemos tenido interrupciones."
              </blockquote>
              <div className="flex items-center justify-center space-x-4">
                <div className="w-16 h-16 bg-yellow-300 rounded-full flex items-center justify-center">
                  <span className="text-2xl">👨‍💼</span>
                </div>
                <div className="text-left">
                  <div className="text-lg font-semibold text-white">Carlos Mendoza</div>
                  <div className="text-blue-200">Cliente desde 2022</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <h3 className="text-3xl font-bold text-white mb-6">
            ¡Únete a nuestra familia digital!
          </h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#plans" className="btn-secondary">
              Ver Planes Disponibles
            </a>
            <a 
              href="https://wa.me/5930997945169?text=Quiero%20formar%20parte%20de%20Wikip%20Internet"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-brand-electric-blue px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
            >
              Contactar Ahora
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StatsSection;
