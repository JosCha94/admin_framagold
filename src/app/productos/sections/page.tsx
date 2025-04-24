'use client'
import { useEffect, useState } from "react";
import ListarProductos from "./listarProductos";
import EditarProducto from "./editarProducto";
import CrearProducto from "./crearProducto";
import BorrarAgregarCategorias from "./borrarAgregarCategorias";
import { Button } from "@/components/ui/button";

export default function PageProductos() {
  const [activa, setActiva] = useState<{ id: number, nombre: string, descripcion: string, estado: number }>({ id: 0, nombre: "", descripcion: "", estado: 0 });
  const [reload, setReload] = useState(0);
  const [categoria, setCategoria] = useState<{ id: number; nombre: string; }[]>([]);
  const [crearProducto, setCrearProducto] = useState(false);
  const [respuesta, setRespuesta] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/categorias/listar', {
          headers: {
            'Content-Type': 'application/json',
          }
        });

        if (!response.ok) {
          throw new Error('Error al obtener los datos');
        }

        const jsonData = await response.json();
        // console.log('Datos obtenidos:', jsonData.data);
        setCategoria(jsonData.data.map((cat: { id: number; nombre: string }) => ({
          id: cat.id,
          nombre: cat.nombre,
        })));
      } catch (error) {
        console.error('Error al obtener los datos:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <section className="container w-full min-h-[80vh] bg-white2">
      <div className="w-full min-h-[80vh] grid grid-cols-2">
        <div className={`h-full p-20 ${activa.id !== 0 ? "" : "col-span-2"}`}>
          {/* <h2 className="pl-150">Productos</h2>
          <div className="mt-20"> */}
          <ListarProductos setActiva={setActiva} reload={reload} categoria={categoria} />
          {/* </div> */}
        </div>
        <div className="h-full flex gap-x-30 p-20">
          <div className="w-[70%]">
            <EditarProducto activa={activa} setActiva={setActiva} setReload={setReload} setRespuesta={setRespuesta} />
          </div>
          <div className="w-[30%]">
            <BorrarAgregarCategorias categoria={categoria} id={activa.id} activa={activa} setActiva={setActiva} setRespuesta={setRespuesta} />
          </div>
        </div>
        {respuesta && (
          <div className="col-span-2 h-[20%] p-20">
            <h2 className="pl-150">{respuesta}</h2>
          </div>
        )}
        {/* Crear Producto */}
        {crearProducto && (
          <div className="col-span-2 h-[20%] p-20">
            <CrearProducto setReload={setReload} categoria={categoria} setRespuesta={setRespuesta} />
          </div>
        )}
      </div>
      <Button variant="boton" className="h-30 px-10 w-full"
        onClick={() => setCrearProducto(!crearProducto)}>
        {crearProducto === false ? 'Mostrar' : 'Ocultar'} crear categoria
      </Button>
    </section >
  );
}
