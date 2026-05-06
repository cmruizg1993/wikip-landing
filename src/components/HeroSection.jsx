import { clsx } from 'clsx';

function HeroSection() {
  return (
    <section id="hero" className="relative pt-16 bg-gradient-to-br from-blue-900 to-purple-900 w-full overflow-x-hidden">
      {/* Desktop Layout - Image with overlaid card */}
      <div className="hidden md:block relative min-h-screen h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 flex items-center justify-center">
          <picture className="w-full h-full">
            <img
              src="/wikip-assets/hero-image.jpg"
              alt="Internet de alta velocidad"
              className="w-full h-full object-contain object-center"
            />
          </picture>
        
          <div className="absolute inset-0 bg-gradient-to-r from-brand-electric-blue/20 to-brand-sky/15"></div>
        </div>

        {/* Content - Animated Card on Left Side */}
        <div className="relative z-10 w-full h-full flex items-start pt-8 lg:pt-16">
          <div className="w-full max-w-[40%] pl-6 pr-4 lg:pl-8 lg:pr-6">
            {/* Animated Hero Card */}
            <div className="animate-fade-in-up bg-brand-electric-blue/90 backdrop-blur-sm rounded-2xl p-6 lg:p-8 shadow-2xl border border-white/20 transform hover:scale-105 transition-all duration-500 w-full">
              {/* Floating Animation Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-brand-sky/50 rounded-full animate-pulse"></div>
              <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-yellow-400/70 rounded-full animate-bounce delay-1000"></div>
              
              <div className="relative">
                {/* Header with Icon */}
                <div className="flex items-center mb-6">
                  <div className="bg-white/20 p-3 rounded-full mr-4 animate-spin-slow">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-white">
                    ¡Conecta Ahora!
                  </h2>
                </div>

                {/* Main Message */}
                <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">
                  Internet Ultra Rápido
                  <span className="block text-yellow-300 text-2xl lg:text-3xl">
                    Desde $16.99/mes
                  </span>
                </h3>
                
                <p className="text-blue-100 text-lg mb-6 leading-relaxed">
                  Disfruta de velocidades hasta <span className="font-bold text-yellow-300">1000 Mbps</span> con instalación gratuita y soporte 24/7.
                </p>

                {/* Features List */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-center animate-slide-in-left" style={{animationDelay: '0.2s'}}>
                    <div className="bg-green-500 rounded-full p-1 mr-3">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                      </svg>
                    </div>
                    <span className="text-white font-medium">Sin cortes ni interrupciones</span>
                  </div>
                  <div className="flex items-center animate-slide-in-left" style={{animationDelay: '0.4s'}}>
                    <div className="bg-green-500 rounded-full p-1 mr-3">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                      </svg>
                    </div>
                    <span className="text-white font-medium">Router WiFi incluido</span>
                  </div>
                  <div className="flex items-center animate-slide-in-left" style={{animationDelay: '0.6s'}}>
                    <div className="bg-green-500 rounded-full p-1 mr-3">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                      </svg>
                    </div>
                    <span className="text-white font-medium">Activación inmediata</span>
                  </div>
                </div>

                {/* CTA Button */}
                <a
                  href="https://wa.me/5930997945169?text=¡Hola!%20Quiero%20contratar%20un%20plan%20de%20internet%20ahora%20mismo.%20¿Pueden%20ayudarme?"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative bg-gradient-to-r from-green-500 to-green-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center w-full animate-pulse-slow"
                >
                  <svg className="w-6 h-6 mr-3 group-hover:animate-bounce" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.306"/>
                  </svg>
                  <span className="text-lg">¡CONTRATAR AHORA!</span>
                  <div className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </a>
                
                {/* Trust Badge */}
                <div className="mt-4 text-center">
                  <p className="text-blue-200 text-sm">
                    <span className="inline-flex items-center">
                      <svg className="w-4 h-4 mr-1 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                      Más de 15,000 clientes satisfechos
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Layout - Image above, card below */}
      <div className="block md:hidden">
        {/* Mobile Hero Image - Full Width */}
        <div className="relative h-[60vh] min-h-[400px] w-full overflow-hidden -mx-0">
          <picture className="w-full h-full block">
            <img
              src="/wikip-assets/hero-image-mobile.jpg"
              alt="Internet de alta velocidad"
              className="w-full h-full object-contain object-center block"
            />
          </picture>
          
          <div className="absolute inset-0 bg-gradient-to-b from-brand-electric-blue/30 to-brand-sky/20"></div>
          
          {/* Optional overlay text on mobile image */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-4">
              <h1 className="text-3xl font-bold mb-2" style={{
                textShadow: '2px 2px 0px #0ea5e9, -2px -2px 0px #0ea5e9, 2px -2px 0px #0ea5e9, -2px 2px 0px #0ea5e9, 1px 1px 0px #0ea5e9, -1px -1px 0px #0ea5e9, 1px -1px 0px #0ea5e9, -1px 1px 0px #0ea5e9'
              }}>
                Wikip.Net
              </h1>
              <p className="text-lg opacity-90" style={{
                textShadow: '1px 1px 0px #0ea5e9, -1px -1px 0px #0ea5e9, 1px -1px 0px #0ea5e9, -1px 1px 0px #0ea5e9'
              }}>
                Internet Ultra Rápido
              </p>
            </div>
          </div>
        </div>

        {/* Mobile Card - Full Width Below Image */}
        <div className="px-4 py-8 bg-gradient-to-br from-blue-900 to-purple-900">
          <div className="animate-fade-in-up bg-brand-electric-blue/95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border border-white/20 w-full">
            {/* Floating Animation Elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-brand-sky/50 rounded-full animate-pulse"></div>
            <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-yellow-400/70 rounded-full animate-bounce delay-1000"></div>
            
            <div className="relative">
              {/* Header with Icon */}
              <div className="flex items-center mb-6 justify-center text-center">
                <div className="bg-white/20 p-3 rounded-full mr-4 animate-spin-slow">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-white">
                  ¡Conecta Ahora!
                </h2>
              </div>

              {/* Main Message */}
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 leading-tight text-center">
                Internet Ultra Rápido
                <span className="block text-yellow-300 text-xl sm:text-2xl">
                  Desde $16.99/mes
                </span>
              </h3>
              
              <p className="text-blue-100 text-base mb-6 leading-relaxed text-center">
                Disfruta de velocidades hasta <span className="font-bold text-yellow-300">1000 Mbps</span> con instalación gratuita y soporte 24/7.
              </p>

              {/* Features List */}
              <div className="space-y-3 mb-8">
                <div className="flex items-center animate-slide-in-left" style={{animationDelay: '0.2s'}}>
                  <div className="bg-green-500 rounded-full p-1 mr-3">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                    </svg>
                  </div>
                  <span className="text-white font-medium">Sin cortes ni interrupciones</span>
                </div>
                <div className="flex items-center animate-slide-in-left" style={{animationDelay: '0.4s'}}>
                  <div className="bg-green-500 rounded-full p-1 mr-3">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                    </svg>
                  </div>
                  <span className="text-white font-medium">Router WiFi incluido</span>
                </div>
                <div className="flex items-center animate-slide-in-left" style={{animationDelay: '0.6s'}}>
                  <div className="bg-green-500 rounded-full p-1 mr-3">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                    </svg>
                  </div>
                  <span className="text-white font-medium">Activación inmediata</span>
                </div>
              </div>

              {/* CTA Button */}
              <a
                href="https://wa.me/5930997945169?text=¡Hola!%20Quiero%20contratar%20un%20plan%20de%20internet%20ahora%20mismo.%20¿Pueden%20ayudarme?"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-gradient-to-r from-green-500 to-green-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center w-full animate-pulse-slow"
              >
                <svg className="w-6 h-6 mr-3 group-hover:animate-bounce" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.306"/>
                </svg>
                <span className="text-lg">¡CONTRATAR AHORA!</span>
                <div className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </a>
              
              {/* Trust Badge */}
              <div className="mt-4 text-center">
                <p className="text-blue-200 text-sm">
                  <span className="inline-flex items-center">
                    <svg className="w-4 h-4 mr-1 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                    Más de 15,000 clientes satisfechos
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
