import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema } from "../lib/validations";
import { clsx } from "clsx";

function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log("Datos del formulario:", data);
    alert("¡Mensaje enviado correctamente!");
    reset();
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
        Contáctanos
      </h2>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Name Field */}
        <div>
          <label className="label">Nombre</label>
          <input
            type="text"
            {...register("name")}
            className={clsx(
              "input",
              errors.name && "input-error"
            )}
            placeholder="Tu nombre completo"
          />
          {errors.name && (
            <p className="error-text">{errors.name.message}</p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label className="label">Email</label>
          <input
            type="email"
            {...register("email")}
            className={clsx(
              "input",
              errors.email && "input-error"
            )}
            placeholder="tu.email@ejemplo.com"
          />
          {errors.email && (
            <p className="error-text">{errors.email.message}</p>
          )}
        </div>

        {/* Message Field */}
        <div>
          <label className="label">Mensaje</label>
          <textarea
            {...register("message")}
            rows={4}
            className={clsx(
              "input resize-none",
              errors.message && "input-error"
            )}
            placeholder="Escribe tu mensaje aquí..."
          />
          {errors.message && (
            <p className="error-text">{errors.message.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className={clsx(
            "w-full btn",
            isSubmitting && "opacity-50 cursor-not-allowed"
          )}
        >
          {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
        </button>
      </form>
    </div>
  );
}

export default ContactForm;
