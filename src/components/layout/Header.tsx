'use client';
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";


const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { loged } = useAuth();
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
        {/* <div className="md:flex gap-20 [&_a]:text-black [&_a]:text-20 [&_a]:font-500 hidden ">
          <Link href="/">Home</Link>
          {(loged?.roles?.some(role => role == 1) || loged?.roles?.some(role => role == 3)) && (
            <Link href="/paginas">Paginas</Link>
          )}
          {(loged?.roles?.some(role => role == 1) || loged?.roles?.some(role => role == 6)) && (
            <>
              <Link href="/categorias">Categorias</Link>
              <Link href="/presentaciones">Presentaciones</Link>
              <Link href="/presentaciones_comerciales">Presentaciones Comerciales</Link>
              <Link href="/marcas">Marcas</Link>
              <Link href="/formas_farmaceuticas">Formas Farmaceuticas</Link>
              <Link href="/unidades_medida">Unidades de Medida</Link>
            </>
          )}
          {(loged?.roles?.some(role => role == 1) || loged?.roles?.some(role => role == 5) || loged?.roles?.some(role => role == 6)) && (
            <Link href="/lotes_productos">Productos_Lotes</Link>
          )}
          {(loged?.roles?.some(role => role == 1) || loged?.roles?.some(role => role == 5)) && (
            <Link href="/entradas">Entradas</Link>
          )}
          {(loged?.roles?.some(role => role == 1) || loged?.roles?.some(role => role == 4) || loged?.roles?.some(role => role == 5)) && (
            <Link href="/pedidos">Pedidos</Link>
          )}
          {loged?.roles?.some(role => role == 1)
            && (
              <Link href="/usuarios">Usuarios</Link>
            )}
        </div> */}
        <div className=" block items-center relative">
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
          <div className={`absolute z-50 top-[-23] md:w-450 w-screen min-h-full bg-white shadow-lg p-4  menu_mobile  transition-transform duration-300 ease-in-out h-screen overflow-y-auto ${isMenuOpen ? 'md:right-[-44] right-[-16] translate-x-0' : 'right-[-390] translate-x-full'
            }`}>
            <div className="container  w-full h-90 flex justify-between items-center font-700  ">
              <Link href="/" className="logo md:hidden block">
                <Image
                  src="/fg_logo.png"
                  alt="Farmagold Logo"
                  width={150}
                  height={50}
                  className="h-70 w-auto"
                />
              </Link>
              <div className="md:block hidden"> </div>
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
            <div className="grid justify-center items-center gap-20 [&_a]:text-black [&_a]:text-30 [&_a]:font-semibold  mt-20 [&_*]:text-center h-full pb-20">
              <Link href="/" onClick={toggleMenu}>Home</Link>
              {(loged?.roles?.some(role => role == 1) || loged?.roles?.some(role => role == 3)) && (
                <Link href="/paginas" onClick={toggleMenu}>Paginas</Link>
              )}
              {(loged?.roles?.some(role => role == 1) || loged?.roles?.some(role => role == 6)) && (
                <>
                  <Link href="/categorias" onClick={toggleMenu}>Categorias</Link>
                  <Link href="/presentaciones" onClick={toggleMenu}>Presentaciones</Link>
                  <Link href="/presentaciones_comerciales" onClick={toggleMenu}>Presentaciones Comerciales</Link>
                  <Link href="/marcas" onClick={toggleMenu}>Marcas</Link>
                  <Link href="/formas_farmaceuticas" onClick={toggleMenu}>Formas Farmaceuticas</Link>
                  <Link href="/unidades_medida" onClick={toggleMenu}>Unidades de Medida</Link>
                  <Link href="/proveedores" onClick={toggleMenu}>Proveedores</Link>

                </>
              )}
              {(loged?.roles?.some(role => role == 1) || loged?.roles?.some(role => role == 5) || loged?.roles?.some(role => role == 6)) && (
                <Link href="/lotes_productos" onClick={toggleMenu}>Productos_Lotes</Link>
              )}
              {(loged?.roles?.some(role => role == 1) || loged?.roles?.some(role => role == 5)) && (
                <Link href="/entradas" onClick={toggleMenu}>Entradas</Link>
              )}
              {(loged?.roles?.some(role => role == 1) || loged?.roles?.some(role => role == 4) || loged?.roles?.some(role => role == 5)) && (
                <Link href="/pedidos" onClick={toggleMenu}>Pedidos</Link>
              )}
              {loged?.roles?.some(role => role == 1)
                && (
                  <Link href="/usuarios" onClick={toggleMenu} >Usuarios</Link>
                )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;




