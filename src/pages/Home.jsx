import { clsx } from "clsx";
import ContactForm from "../components/ContactForm";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center min-h-screen text-center">
          {/* Welcome Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-8">
            🎉 Bienvenido al proyecto Wikip Landing
          </div>
          
          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
            Wikip
            <span className="text-blue-600"> Landing</span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl">
            Un proyecto React moderno construido con las mejores prácticas, 
            Tailwind CSS y una arquitectura escalable.
          </p>
          
          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 w-full max-w-4xl">
            <FeatureCard 
              icon="⚡"
              title="Rápido y Moderno"
              description="Construido con Vite, React 18 y las últimas tecnologías web."
            />
            <FeatureCard 
              icon="🎨"
              title="Diseño Hermoso"
              description="Estilizado con Tailwind CSS y componentes reutilizables."
            />
            <FeatureCard 
              icon="🛠️"
              title="Escalable"
              description="Arquitectura bien estructurada y siguiendo mejores prácticas."
            />
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-12">
            <button className={clsx(
              "px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-200",
              "bg-blue-600 text-white hover:bg-blue-700 hover:scale-105"
            )}>
              Comenzar Ahora
            </button>
            <button className={clsx(
              "px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-200",
              "bg-white text-blue-600 border-2 border-blue-600 hover:bg-blue-50"
            )}>
              Ver Documentación
            </button>
          </div>
        </div>
      </div>
      
      {/* Contact Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Tienes alguna pregunta?
            </h2>
            <p className="text-xl text-gray-600">
              Estamos aquí para ayudarte. Envíanos un mensaje.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-600">
            <p>&copy; 2025 Wikip Landing.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Feature Card Component
function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-200">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

export default Home;
