'use client'
import { useState } from "react";
import ListarProveedores from "./listarProveedor";
import EditarProveedor from "./editarProveedor";
import CrearProveedor from "./crearProveedor";
import { useAuth } from "@/context/AuthContext";

export default function PageProveedores() {
  const [activa, setActiva] = useState<{ id: number, ruc: string, razon_social: string, contacto: string, email: string, telefono: string, logo: File | null, estado: number }>({ id: 0, ruc: "", razon_social: "", contacto: "", email: "", telefono: "", logo: null, estado: 0 });
  const [reload, setReload] = useState(0);
  const { loged } = useAuth();

  if (loged?.roles?.some(role => role == 1) && loged?.roles?.some(role => role == 6)) {
    return;
  }
  return (
    <section className="container w-full md:min-h-[80vh] bg-white2">
      <div className="w-full min-h-[80vh] grid md:grid-cols-2 grid-cols-1 gap-5">
        <div className="h-full md:p-20">
          <h2 className="md:pl-150 flex md:justify-start justify-center">Proveedores</h2>
          <div className="mt-20">
            <ListarProveedores setActiva={setActiva} reload={reload} />
          </div>
        </div>
        <div className="h-full md:p-20 pb-20">
          <EditarProveedor activa={activa} setActiva={setActiva} setReload={setReload} />
        </div>

        <div className="md:col-span-2 h-[20%] md:p-20">
          <CrearProveedor setReload={setReload} />
        </div>
      </div>
    </section >
  );
}
