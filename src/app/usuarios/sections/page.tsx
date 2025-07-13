'use client'
import { useState } from "react";
import ListarUsersRol from "./listarUsersRol";
import EditarMarca from "./editarUser";
import CrearMarca from "./crearMarca";

export default function PageUsersRol() {
  const [activa, setActiva] = useState<{ id: number, nombre: string, estado: number, rol: string }>({ id: 0, nombre: "", estado: 0, rol: "" });
  const [reload, setReload] = useState(0);

  return (
    <section className="container w-full md:min-h-[80vh] bg-white2">
      <div className="w-full min-h-[80vh] grid md:grid-cols-2 grid-cols-1 gap-5">
        <div className="h-full md:p-20">
          <h2 className="md:pl-150 flex md:justify-start justify-center">Usuarios</h2>
          <div className="mt-20">
            <ListarUsersRol setActiva={setActiva} reload={reload} setReload={setReload} />
          </div>
        </div>
        <div className="h-full md:p-20">
          <EditarMarca activa={activa} setActiva={setActiva} setReload={setReload} />
        </div>

        <div className="md:col-span-2 h-[20%] md:p-20">
          <CrearMarca setReload={setReload} />
        </div>
      </div>
    </section >
  );
}
