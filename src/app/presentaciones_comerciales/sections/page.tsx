'use client'
import { useState } from "react";
import ListarPresentaciones from "./listarPresentaciones";
import EditarPresentacion from "./editarPresentacion";
import CrearPresentacion from "./crearPresentacion";
import { useAuth } from "@/context/AuthContext";

export default function PagePresentaciones() {
  const [activa, setActiva] = useState<{ id: number, nombre: string, estado: number }>({ id: 0, nombre: "", estado: 0 });
  const [reload, setReload] = useState(0);
  const { loged } = useAuth();

  if (loged?.roles?.some(role => role == 1) && loged?.roles?.some(role => role == 6)) {
    return;
  }
  return (
    <section className="container w-full md:min-h-[80vh] bg-white2">
      <div className="w-full min-h-[80vh] grid md:grid-cols-2 grid-cols-1 gap-5">
        <div className="h-full md:p-20">
          <h2 className="md:pl-150 flex md:justify-start justify-center">Presentaciones comerciales</h2>
          <div className="mt-20 pb-20">
            <ListarPresentaciones setActiva={setActiva} reload={reload} />
          </div>
        </div>
        <div className="h-full md:p-20 pb-20">
          <EditarPresentacion activa={activa} setActiva={setActiva} setReload={setReload} />
        </div>

        <div className="md:col-span-2 h-[20%] md:p-20 pb-20">
          <CrearPresentacion setReload={setReload} />
        </div>
      </div>
    </section >
  );
}
