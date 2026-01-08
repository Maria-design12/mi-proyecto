
import { useEffect, useState } from "react";
import {Header}  from "./components/Header";
import  HomeSection  from "./components/HomeSection";
import AboutSection  from "./components/AboutSection";
import  ContactSection  from "./components/ContactSection";
import TrabajosSection from "./components/TrabajosSection"; 

import type { JSX } from "react";

type Route =
  | { name: "home" }
  | { name: "obra"; id: string };

function parseHash(): Route {
  const raw = (window.location.hash || "#/").replace(/^#/, ""); 
  const parts = raw.split("/").filter(Boolean);
  if (parts[0] === "obra" && parts[1]) return { name: "obra", id: parts[1] };
  return { name: "home" };
}

export default function App(): JSX.Element {
  const [route, setRoute] = useState<Route>(() => parseHash());

  useEffect(() => {
    function onHashChange() {
      setRoute(parseHash());
    }
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return (
    <>
      <Header />
      {route.name === "home" && (
        <>
          <HomeSection />
          <main>
            <TrabajosSection />
            <ContactSection />
            <AboutSection />
          </main>
        </>
      )}
    </>
  );
}
