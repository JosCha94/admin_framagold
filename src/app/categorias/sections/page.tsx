'use client'
import { useState } from "react";
import ListarCategorias from "./listar_categorias";
import EditarCategoria from "./editarCategoria";
import CrearCategoria from "./crearCategoria";
import { useAuth } from "@/context/AuthContext";

export default function PageCategorias() {
  const [activa, setActiva] = useState<{ id: number, nombre: string, estado: number }>({ id: 0, nombre: "", estado: 0 });
  const [reload, setReload] = useState(0);
  const { loged } = useAuth();

  if (loged?.roles?.some(role => role == 1) && loged?.roles?.some(role => role == 6)) {
    return;
  }
  return (
    <section className="container w-full min-h-[80vh] bg-white2">
      <div className="w-full min-h-[80vh] grid md:grid-cols-2 grid-cols-1 gap-4">
        <div className="h-full md:p-20">
          <h2 className="md:pl-150 flex md:justify-start justify-center">Categorias</h2>
          <div className="mt-20 ">
            <ListarCategorias setActiva={setActiva} reload={reload} />
          </div>
        </div>
        <div className="h-full p-20">
          <EditarCategoria activa={activa} setActiva={setActiva} setReload={setReload} />
        </div>
        <div className="md:col-span-2 h-[20%] p-20">
          <CrearCategoria setReload={setReload} />
        </div>
      </div>
    </section >
  );
}
