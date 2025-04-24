'use client'
import { useState } from "react";
import ListarPresentaciones from "./listarPresentaciones";
import EditarPresentacion from "./editarPresentacion";
import CrearPresentacion from "./crearPresentacion";

export default function PagePresentaciones() {
  const [activa, setActiva] = useState<{ id: number, nombre: string, estado: number }>({ id: 0, nombre: "", estado: 0 });
  const [reload, setReload] = useState(0);
  const [respuesta, setRespuesta] = useState<string | null>('null');

  return (
    <section className="container w-full min-h-[80vh] bg-white2">
      <div className="w-full min-h-[80vh] grid grid-cols-2">
        <div className="h-full p-20">
          <h2 className="pl-150">Presentaciones</h2>
          <div className="mt-20">
            <ListarPresentaciones setActiva={setActiva} reload={reload} />
          </div>
        </div>
        <div className="h-full p-20">
          <EditarPresentacion activa={activa} setActiva={setActiva} setReload={setReload} setRespuesta={setRespuesta} />
        </div>
        {respuesta && (
          <div className="col-span-2 h-[20%] p-20">
            <h2 className="pl-150">{respuesta}</h2>
          </div>
        )}
        <div className="col-span-2 h-[20%] p-20">
          <CrearPresentacion setReload={setReload} setRespuesta={setRespuesta} />
        </div>
      </div>
    </section >
  );
}
