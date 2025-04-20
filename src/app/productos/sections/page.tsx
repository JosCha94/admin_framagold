'use client'
import { useEffect, useState } from "react";
import ListarProductos from "./listarProductos";
import EditarProducto from "./editarProducto";
import CrearProducto from "./crearProducto";

export default function PageProductos() {
  const [activa, setActiva] = useState<{ id: number, nombre: string, descripcion: string, estado: number }>({ id: 0, nombre: "", descripcion: "", estado: 0 });
  const [reload, setReload] = useState(0);
  const [categoria, setCategoria] = useState<{ id: number; nombre: string; }[]>([]);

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
        <div className="h-full p-20">
          <h2 className="pl-150">Productos</h2>
          <div className="mt-20">
            <ListarProductos setActiva={setActiva} reload={reload} />
          </div>
        </div>
        <div className="h-full p-20">
          <EditarProducto activa={activa} setActiva={setActiva} setReload={setReload} categoria={categoria} />
        </div>
        <div className="col-span-2 h-[20%] p-20">
          <CrearProducto setReload={setReload} categoria={categoria} />
        </div>
      </div>
    </section >
  );
}
