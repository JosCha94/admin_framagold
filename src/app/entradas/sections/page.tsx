'use client'
import { useState } from "react";
import ListarEntradas from "./listar_entradas";
import CrearEntrada from "./crearEntrada";
import { useAuth } from "@/context/AuthContext";

export default function PageCategorias() {
  const [activa, setActiva] = useState(false);
  const [reload, setReload] = useState(0);
  const { loged } = useAuth();

  if (!loged?.roles?.some(role => role == 1) && !loged?.roles?.some(role => role == 5)) {
    return;
  }
  return (
    <section className="container w-full min-h-[80vh] max-h-auto bg-white2 pb-5">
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
