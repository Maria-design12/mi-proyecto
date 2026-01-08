
import { Phone, Mail } from "lucide-react";


export default function ContactSection() {
  return (
    <section className="min-h-screen min-w-screen p-8 bg-[#e9e6e0]">
      <h1 className="text-3xl md:text-4xl font-light text-neutral-700 mb-8">
        Contacto
      </h1>

      <div className="flex flex-col gap-4 text-neutral-700 text-lg">

        <div className="flex items-center gap-3">
          <Phone className="h-5 w-5" />
          <span>+34 648 646 769</span> 
        </div>

        <div className="flex items-center gap-3">
          <Mail className="h-5 w-5" />
          <span>mariatur2004@gmail.com</span>
        </div>

      </div>

      <h1 className="text-3xl md:text-2xl font-light text-neutral-700 mb-8 mt-20">Nos gustaría saber tu opinion</h1>
   
   
       <form className="mt-6 max-w-md flex flex-col gap-4">

  <div className="flex flex-col">
    <label className="text-neutral-700 text-sm mb-1">Nombre</label>
    <input
      type="text"
      className="p-2 border border-neutral-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-neutral-400"
      placeholder="Tu nombre"
      required
    />
  </div>

  <div className="flex flex-col">
    <label className="text-neutral-700 text-sm mb-1">Email</label>
    <input
      type="email"
      className="p-2 border border-neutral-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-neutral-400"
      placeholder="tuemail@ejemplo.com"
      required
    />
  </div>

  <div className="flex flex-col">
    <label className="text-neutral-700 text-sm mb-1">Mensaje</label>
    <textarea
      rows={5}
      className="p-2 border border-neutral-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-neutral-400"
      placeholder="Escribe tu mensaje…"
      required
    />
  </div>

  <button
    type="submit"
    className="mt-2 text-[#e9e6e0] bg-neutral-700 py-2 rounded-md hover:opacity-80 transition"
  >
    Enviar
  </button>
</form>
    </section>
  );
}
