import React from "react";
import Link from "next/link";
const Header = () => {
  return (
    <header className="container  w-full  h-77 flex justify-between items-center font-700 bg-white shadow-md">
      <div className="logo">
        <h1 className="text-black text-20">Logo</h1>
      </div>
      <div className="flex gap-20 [&_a]:text-black [&_a]:text-20 [&_a]:font-500">
        <Link href="/">Home</Link>
        <Link href="/paginas">Paginas</Link>
        <Link href="/proveedores">Proveedores</Link>
        <Link href="/farmacovigilancia">Farmacovigilancia</Link>
        <Link href="/pedidos">Pedidos</Link>
        <Link href="/contacto">Contacto</Link>
      </div>
    </header>
  );
};

export default Header;
