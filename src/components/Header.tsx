import { NavLink } from "react-router";
import { Button } from "./ui/button";

export const Header = () => {
  return (
    <header className="w-full bg-[#e9e6e0] border-b border-neutral-200 shadow-sm">
      
      <div className="hidden md:flex w-full px-6 py-6 items-center justify-between">
        <span className="text-2xl font-light tracking-wide text-neutral-700">
          María Tur
        </span>
      </div>

      <nav className=" top-0 z-50 border-t text-neutral-700 bg-[#e9e6e0] bg-opacity-95 backdrop-blur-sm px-6 py-3">
        <div className="flex gap-4 justify-center md:justify-end">
          
          <Button variant="outline"
          className="bg-[#e9e6e0] hover:bg-[#dad7d1]">
            <NavLink to="/sobre-mi">Sobre mí</NavLink>
          </Button>

          <Button variant="outline"
          className="bg-[#e9e6e0] hover:bg-[#dad7d1]">
            <NavLink to="/trabajos">Trabajos</NavLink>
          </Button>

          <Button variant="outline"
          className="bg-[#e9e6e0] hover:bg-[#dad7d1]">
            <NavLink to="/contacto">Contacto</NavLink>
          </Button>

        </div>
      </nav>
    </header>
  );
};
