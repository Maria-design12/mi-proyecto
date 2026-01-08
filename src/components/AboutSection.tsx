

export default function AboutSection() {
  return (
    <section className="min-h-screen p-8 bg-[#e9e6e0]">
      <h1 className="text-3xl md:text-4xl font-light text-neutral-700 mb-4">Sobre mí</h1>
      <p className="text-neutral-600 leading-relaxed text-base md:text-lg text-justify">
        Soy una joven artista nacida en Valencia, mi práctica se basa en la investigación y experimentación fotográfica, especialmente en el ámbito de la fotografía analógica. Me interesa explorar cómo los procesos tradicionales dialogan con nuevas tecnologías y métodos contemporáneos, desarrollando proyectos que combinan técnicas artesanales con enfoques experimentales y actuales.
</p>

<h1 className="text-3xl md:text-2xl mt-10 font-light text-neutral-700 mb-4">Estudios</h1>
   <p className="text-neutral-600 leading-relaxed text-base md:text-lg text-justify">
  Estudio Bellas Artes en la Universitat Politècnica de València, donde inicié y empecé a desarrollar mi práctica artística.</p>
   
   <div className="flex flex-col gap-6
">
   <a
  href="https://www.upv.es"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block px-6 py-2 mt-6 bg-[#e9e6e0] text-neutral-700 border border-neutral-700 rounded-md hover:opacity-80 transition"
>
  UPV
</a>

<div className="mt-6 rounded-lg overflow-hidden shadow-md max-w-lg">
  <iframe
    title="Ubicación UPV"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3105.3043910402067!2d-0.3514903846531751!3d39.48104617948371!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd605d17f2b59747%3A0x1c29690c6ab5a2bb!2sFacultad%20de%20Bellas%20Artes%20-%20UPV!5e0!3m2!1ses!2ses!4v1710000000000"
    className="w-full h-64"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>
</div>
    </section>

  );
}



