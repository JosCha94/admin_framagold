'use client'
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import ListarUnidades from "./listarUnidades";
import EditarUnidad from "./editarUnidad";
import CrearUnidad from "./crearUnidad";

export default function PagePresentaciones() {
  const [activa, setActiva] = useState<{ id: number, nombre: string, abreviacion: string, estado: number }>({ id: 0, nombre: "", abreviacion: "", estado: 0 });
  const [reload, setReload] = useState(0);
  const { loged } = useAuth();

  if (loged?.roles?.some(role => role == 1) && loged?.roles?.some(role => role == 6)) {
    return;
  }
  return (
    <section className="container w-full md:min-h-[80vh] bg-white2">
      <div className="w-full min-h-[80vh] grid md:grid-cols-2 grid-cols-1 gap-5">
        <div className="h-full md:p-20">
          <h2 className="md:pl-150 flex md:justify-start justify-center">Unidades de medida</h2>
          <div className="mt-20 pb-20">
            <ListarUnidades setActiva={setActiva} reload={reload} />
          </div>
        </div>
        <div className="h-full md:p-20 pb-20">
          <EditarUnidad activa={activa} setActiva={setActiva} setReload={setReload} />
        </div>

        <div className="md:col-span-2 h-[20%] md:p-20 pb-20">
          <CrearUnidad setReload={setReload} />
        </div>
      </div>
    </section >
  );
}
