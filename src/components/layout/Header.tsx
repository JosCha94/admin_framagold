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
        <Link href="/categorias">Categorias</Link>
        <Link href="/presentaciones">Presentaciones</Link>
        <Link href="/productos">Productos</Link>
        <Link href="/lotes_productos">Productos_Lotes</Link>
      </div>
    </header>
  );
};

export default Header;
