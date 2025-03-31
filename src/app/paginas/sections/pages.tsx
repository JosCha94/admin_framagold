'use client'
import Nosotros from "./nosotros";
import Home from "./home";
import Proveedores from "./proveedores";
import Farmacovigilancia from "./farmacovigilancia";
import Pedidos from "./pedidos";
import Contacto from "./contacto";
import { useState } from "react";

export default function Pages() {
  const [activePage, setActivePage] = useState("home");
  return (
    <section>
      <div className="w-screen min-h-screen max-h-auto bg-white flex">
        <div className="w-[20%] min-h-screen max-h-auto">
          <nav>
            <ul className="flex flex-col gap-6 p-4 [&_li]:text-black [&_li]:text-20 [&_li]:font-500 [&_li]:cursor-pointer [&_li:hover]:text-blue-600">
              <li><button onClick={() => setActivePage('home')}>Home</button></li>
              <li><button onClick={() => setActivePage('nosotros')}>Nosotros</button></li>
              <li><button onClick={() => setActivePage('proveedores')}>Proveedores</button></li>
              <li><button onClick={() => setActivePage('farmacovigilancia')}>Farmacovigilancia</button></li>
              <li><button onClick={() => setActivePage('pedidos')}>Pedidos</button></li>
              <li><button onClick={() => setActivePage('contacto')}>Contacto</button></li>
            </ul>
          </nav>
        </div>
        <div className="w-full min-h-screen max-h-auto">
          {activePage === "home" && <Home />}
          {activePage === "nosotros" && <Nosotros />}
          {activePage === "proveedores" && <Proveedores />}
          {activePage === "farmacovigilancia" && <Farmacovigilancia />}
          {activePage === "pedidos" && <Pedidos />}
          {activePage === "contacto" && <Contacto />}
        </div>
      </div>
    </section>
  );
}