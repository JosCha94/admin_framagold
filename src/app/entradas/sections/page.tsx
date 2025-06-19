'use client'
import { useState } from "react";
import ListarEntradas from "./listar_entradas";
import CrearEntrada from "./crearEntrada";


export default function PageCategorias() {
  const [activa, setActiva] = useState(false);
  const [reload, setReload] = useState(0);


  return (
    <section className="container w-full min-h-[80vh] bg-white2">
      <div className={`w-full min-h-[80vh]`}>
        {!activa && (
          <div className="h-full md:p-20">
            <h2 className="text-center">Entradas</h2>
            <div className="mt-20">
              <ListarEntradas setActiva={setActiva} reload={reload} />
            </div>
          </div>
        )}
        {activa && (
          <div className="h-full p-20">
            <CrearEntrada setActiva={setActiva} setReload={setReload} />
          </div>
        )}
      </div>
    </section >
  );
}
