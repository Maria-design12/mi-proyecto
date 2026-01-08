


import { Card, CardContent } from './ui/card';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent
} from './ui/accordion';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
export default function TrabajosSection() {
  return (
    <section className="min-h-screen p-8 bg-[#e9e6e0]">
      <h1 className="text-3xl md:text-4xl font-light text-neutral-700 mb-8">Trabajos</h1>

      
      <Accordion type="single" collapsible>
        <AccordionItem value="escaner">
          <AccordionTrigger className="text-neutral-700 font-light mt-10 decoration-2 md:text-3xl">
            Escáner
          </AccordionTrigger>

          <AccordionContent>
            
            <Card className="mt-8 flex flex-col items-center w-fit mx-auto p-3 bg-[#e9e6e0] border border-[#dcd7cc] hover:border-neutral-400
 rounded-lg">
              <CardContent className="flex flex-col items-center">
                <img
                  src="/images/trabajos/Escaner/playa.jpg/escaner_playa.jpg"
                  className="h-80 object-contain rounded-md"
                />
                <h3 className="font-light text-neutral-700 mt-5">
                    <Dialog>
  <DialogTrigger>Entreluces</DialogTrigger>
  <DialogContent className="text-neutral-700 bg-[#e9e6e0] ">
    <DialogHeader>
      <DialogTitle className="text-center">Entreluces</DialogTitle>
      <DialogDescription className="text-center space-y-1">
       <p> Fotografía analógica. </p>
       <p> Ampliación sobre escáner.</p>
        <p>108x150cm</p>
      </DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>
                </h3>
              </CardContent>
            </Card>

           
            <Card className="mt-8 flex flex-col items-center w-fit mx-auto p-3 bg-[#e9e6e0] border border-[#dcd7cc] hover:border-neutral-400
 rounded-lg">
              <CardContent className="flex flex-col items-center">
                <img
                  src="/images/trabajos/Escaner/Elefante/elefante.jpg"
                  className="h-80 object-contain rounded-md"
                />
                <h3 className="font-light text-neutral-700 mt-5">
                    <Dialog>
  <DialogTrigger>Retrato de un gigante</DialogTrigger>
  <DialogContent className="text-neutral-700 bg-[#e9e6e0] ">
    <DialogHeader>
      <DialogTitle className="text-center">Retrato de un gigante</DialogTitle>
      <DialogDescription className="text-center space-y-1">
        <p>Fotografía analógica. </p>
        <p>Ampliación sobre escáner. </p>
        <p>108x150cm </p>
      </DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>
                </h3>
              </CardContent>
            </Card>

            <Card className="mt-8 flex flex-col items-center w-fit mx-auto p-3 bg-[#e9e6e0] border border-[#dcd7cc] hover:border-neutral-400
 rounded-lg">
              <CardContent className="flex flex-col items-center">
                <div className="flex gap-4">
                  <img
                    src="/images/trabajos/Escaner/Abstractas/AbstractaUno/A1.jpg"
                    className="h-80 object-contain rounded-md"
                  />
                  <img
                    src="/images/trabajos/Escaner/Abstractas/AbstractaDos/A2.jpg"
                    className="h-80 object-contain rounded-md"
                  />
                </div>

                <h3 className="font-light text-neutral-700 mt-5">
                  <Dialog>
  <DialogTrigger>Trópico</DialogTrigger>
  <DialogContent className="text-neutral-700 bg-[#e9e6e0] ">
    <DialogHeader>
      <DialogTitle className="text-center">Trópico</DialogTitle>
      <DialogDescription className="text-center space-y-1">
       <p> Fotografía analógica. </p>
       <p> Ampliación sobre escáner.</p>
      <p> Dos piezas de 50x70cm </p>
      </DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>
                </h3>
              </CardContent>
            </Card>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      
      <Accordion type="single" collapsible>
        <AccordionItem value="filmsoup">
          <AccordionTrigger className="text-neutral-700 mt-10 font-light decoration-2 md:text-3xl">
            Film soup
          </AccordionTrigger>

          <AccordionContent>
            <Card className="mt-8 flex flex-col items-center mx-auto p-3 bg-[#e9e6e0] border border-[#dcd7cc] hover:border-neutral-400 rounded-lg max-w-4xl w-full">
              <CardContent className="flex flex-col items-center w-full">

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full">
                  <img src="/images/trabajos/FilmSoupPlaya/senor.jpg" alt="Señor en la playa" loading="lazy" className="w-full h-48 md:h-64 object-cover rounded-md" />

                  <img src="/images/trabajos/FilmSoupPlaya/senor_espalda.jpg" alt="Señor de espaldas" loading="lazy" className="w-full h-48 md:h-64 object-cover rounded-md" />
                
                  <img src="/images/trabajos/FilmSoupPlaya/senor_espalda2.jpg" alt="Señor de espaldas 2" loading="lazy" className="w-full h-48 md:h-64 object-cover rounded-md" />
                
                  <img src="/images/trabajos/FilmSoupPlaya/chicas.jpg" alt="Chicas en la playa" loading="lazy" className="w-full h-48 md:h-64 object-cover rounded-md" />
                
                  <img src="/images/trabajos/FilmSoupPlaya/gente.jpg" alt="Gente en la playa" loading="lazy" className="w-full h-48 md:h-64 object-cover rounded-md" />
                
                  <img src="/images/trabajos/FilmSoupPlaya/dos_andando.jpg" alt="Dos andando" loading="lazy" className="w-full h-48 md:h-64 object-cover rounded-md" />
                </div>

                <h3 className="font-light text-neutral-700 mt-5"><Dialog>
  <DialogTrigger>Playa</DialogTrigger>
  <DialogContent className="text-neutral-700 bg-[#e9e6e0] ">
    <DialogHeader>
      <DialogTitle className="text-center">Playa</DialogTitle>
      <DialogDescription className="text-center space-y-1">
  <p>Serie de 6 fotografías.</p>
  <p>Fotografía analógica intervenida mediante film soup.</p>
  <p>21x30cm cada pieza</p>
</DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog></h3>
              </CardContent>
            </Card>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

    </section>
  );
}
