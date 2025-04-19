'use client'
import { useState } from "react";
import ListarProductos from "./listarProductos";
import EditarPresentacion from "./editarProducto";
import CrearPresentacion from "./crearProducto";

export default function PageProductos() {
  const [activa, setActiva] = useState<{ id: number, nombre: string, descripcion: string, estado: number }>({ id: 0, nombre: "", descripcion: "", estado: 0 });
  const [reload, setReload] = useState(0);

  return (
    <section className="container w-full min-h-[80vh] bg-white2">
      <div className="w-full min-h-[80vh] grid grid-cols-2">
        <div className="h-full p-20">
          <h2 className="pl-150">Productos</h2>
          <div className="mt-20">
            <ListarProductos setActiva={setActiva} reload={reload} />
          </div>
        </div>
        <div className="h-full p-20">
          <EditarPresentacion activa={activa} setActiva={setActiva} setReload={setReload} />
        </div>
        <div className="col-span-2 h-[20%] p-20">
          <CrearPresentacion setReload={setReload} />
        </div>
      </div>
    </section >
  );
}
