'use client';
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="w-screen bg-white ">
      <div className="container mx-auto w-full h-80 flex justify-between items-center font-700">
        <Link href="/" className="logo">
          <Image
            src="/fg_logo.png"
            alt="Farmagold Logo"
            width={150}
            height={50}
            className="h-70 w-auto"
          />
        </Link>
        <div className="md:flex gap-20 [&_a]:text-black [&_a]:text-20 [&_a]:font-500 hidden ">
          <Link href="/">Home</Link>
          <Link href="/paginas">Paginas</Link>
          <Link href="/categorias">Categorias</Link>
          <Link href="/presentaciones">Presentaciones</Link>
          <Link href="/marcas">Marcas</Link>
          <Link href="/lotes_productos">Productos_Lotes</Link>
          <Link href="/entradas">Entradas</Link>
          <Link href="/pedidos">Pedidos</Link>
          <Link href="/usuarios">Usuarios</Link>

        </div>
        <div className="md:hidden block items-center relative">
          <button className="p-2 btn_open_menu"
            onClick={toggleMenu}
            aria-label="Abrir menú de navegación"
          >
            <Image
              src="/menu.svg"
              alt="icon Menu"
              width={32}
              height={32}
            />
          </button>
          <div className={`absolute z-50 top-[-29] w-screen min-h-screen max-h-auto bg-white shadow-lg p-4 menu_mobile md:hidden block transition-transform duration-300 ease-in-out ${isMenuOpen ? 'right-[-12] translate-x-0' : 'right-[-390] translate-x-full'
            }`}>
            <div className="container  w-full h-90 flex justify-between items-center font-700  ">
              <Link href="/" className="logo">
                <Image
                  src="/fg_logo.png"
                  alt="Farmagold Logo"
                  width={150}
                  height={50}
                  className="h-70 w-auto"
                />
              </Link>
              <button className="p-2"
                onClick={toggleMenu}
                aria-label="Cerrar menú de navegación"
              >
                <Image
                  src="/icon-close.svg"
                  alt="icon close"
                  width={30}
                  height={30}
                />
              </button>
            </div>
            <div className="grid justify-center items-center gap-20 [&_a]:text-black [&_a]:text-30 [&_a]:font-semibold  mt-20 [&_*]:text-center">
              <Link href="/">Home</Link>
              <Link href="/paginas" onClick={toggleMenu}>Paginas</Link>
              <Link href="/categorias" onClick={toggleMenu}>Categorias</Link>
              <Link href="/presentaciones" onClick={toggleMenu}>Presentaciones</Link>
              <Link href="/marcas" onClick={toggleMenu}>Marcas</Link>
              <Link href="/lotes_productos" onClick={toggleMenu}>Productos_Lotes</Link>
              <Link href="/entradas" onClick={toggleMenu}>Entradas</Link>
              <Link href="/pedidos" onClick={toggleMenu}>Pedidos</Link>
              <Link href="/usuarios" onClick={toggleMenu} >Usuarios</Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;




