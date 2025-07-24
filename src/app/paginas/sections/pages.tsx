'use client'
import Nosotros from "./nosotros/page";
import Home from "./home/page";
import Proveedores from "./proveedores/page";
import Farmacovigilancia from "./farmacovigilancia/page";
import Contacto from "./contacto/page";
import { useState } from "react";
import TerminosCondiciones from "./terminos-condiciones/page";
import { useAuth } from "@/context/AuthContext";


export default function Pages() {
  const [activePage, setActivePage] = useState("home");
  const { loged } = useAuth();

  if (loged?.roles?.some(role => role == 1) && loged?.roles?.some(role => role == 3)) {
    return;
  }
  return (
    <section className="container bg-white2">
      <div className="w-full min-h-screen max-h-auto py-50 bg-white2 flex md:flex-row flex-col">
        <div className="md:w-[20%] w-full md:min-h-screen min-h-auto max-h-auto">
          <nav className="w-fit">
            <ul className="flex md:flex-col flex-row flex-wrap gap-6 p-4 [&_li]:text-black [&_li]:text-20 [&_li]:font-500 [&_li]:cursor-pointer [&_li:hover]:text-dorado/80">
              <li className={activePage === "home" ? 'border-b-3 border-dorado' : ''}><button onClick={() => setActivePage('home')}>Home</button></li>
              <li className={activePage === "nosotros" ? 'border-b-3 border-dorado' : ''}><button onClick={() => setActivePage('nosotros')}>Nosotros</button></li>
              <li className={activePage === "proveedores" ? 'border-b-3 border-dorado' : ''}><button onClick={() => setActivePage('proveedores')}>Proveedores</button></li>
              <li className={activePage === "farmacovigilancia" ? 'border-b-3 border-dorado' : ''}><button onClick={() => setActivePage('farmacovigilancia')}>Farmacovigilancia</button></li>
              <li className={activePage === "contacto" ? 'border-b-3 border-dorado' : ''}><button onClick={() => setActivePage('contacto')}>Contacto</button></li>
              <li className={activePage === "terminosCondiciones" ? 'border-b-3 border-dorado' : ''}><button onClick={() => setActivePage('terminosCondiciones')}>Terminos y condiciones</button></li>
            </ul>
          </nav>
        </div>
        <div className="w-full min-h-screen max-h-auto ">
          {activePage === "home" && <Home />}
          {activePage === "nosotros" && <Nosotros />}
          {activePage === "proveedores" && <Proveedores />}
          {activePage === "farmacovigilancia" && <Farmacovigilancia />}
          {activePage === "contacto" && <Contacto />}
          {activePage === "terminosCondiciones" && <TerminosCondiciones />}
        </div>
      </div>
    </section>
  );
}