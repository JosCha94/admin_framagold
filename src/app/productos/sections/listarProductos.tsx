'use client'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Props {
  setActiva: React.Dispatch<React.SetStateAction<{ id: number; nombre: string; descripcion: string; estado: number; }>>;
  reload?: number;
  categoria: { id: number; nombre: string }[];
}
export default function ListarProductos({ setActiva, reload, categoria }: Props) {
  interface Item {
    id: number;
    nombre: string;
    descripcion: string;
    estado: number;
    categoria: number;
  }

  const [data, setData] = useState<Item[]>([]);
  const [buscar, setBuscar] = useState<string>('');
  const [] = useState<number | null>(null);
  const [filtroCategoria, setFiltroCategoria] = useState<Item[]>([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/productos/listar', {
          headers: {
            'Content-Type': 'application/json',
          }
        });

        if (!response.ok) {
          throw new Error('Error al obtener los datos');
        }

        const jsonData = await response.json();
        // console.log('Datos obtenidos:', jsonData.data);
        setData(jsonData.data);
      } catch (error) {
        console.error('Error al obtener los datos:', error);
      }
    };

    fetchData();
  }, [reload]);

  const dataFiltrada = data.filter(
    (producto, index, self) =>
      index === self.findIndex((p) => p.nombre === producto.nombre)
  );

  // Determinar el conjunto de datos base para el filtro de búsqueda
  const baseParaBusqueda = filtroCategoria.length > 0 ? filtroCategoria : dataFiltrada;

  // Aplicar el filtro de búsqueda
  const productosFiltrados = baseParaBusqueda.filter((dato) =>
    dato.nombre.toLowerCase().includes(buscar.toLowerCase())
  );
  // console.log(data)
  return (
    <>
      <div className='mb-20'>
        <h2 className="text-center">Productos</h2>
        <div className='flex gap-x-20 mt-20 items-center justify-center'>
          <Input type='text'
            placeholder='Buscar producto'
            onChange={(e) => {
              setBuscar(e.target.value);
            }}
            className='h-30 w-auto' />

          <Button
            variant="boton3"
            size={"boton"}
            onClick={() => {
              setFiltroCategoria([]);
              setBuscar('');
            }}
            className="px-8"
          >
            Todos
          </Button>
          {categoria.length > 0 && (
            categoria.map((cat, index) => (

              <Button
                key={index}
                variant="boton3"
                size={"boton"}
                onClick={() => {
                  // Filtrar los datos por la categoría seleccionada
                  const filtrados = data.filter((dato) => dato.categoria === cat.id);
                  setFiltroCategoria(filtrados); // Guardar los datos filtrados en el estado
                }}
                className="px-8"
              >
                {cat.nombre}
              </Button>
            )))}
        </div>

      </div>
      <div className='grid grid-cols-2 gap-15'>
        {Array.isArray(productosFiltrados) ? (
          productosFiltrados.map((item, index) => (
            <a title='Clic para editar' key={index} className={`text-20 decoration-none cursor-pointer ${item.estado === 0 ? 'text-red-500' : ''}`}
              onClick={() => setActiva({ id: item.id, nombre: item.nombre, descripcion: item.descripcion, estado: item.estado })}>{item.nombre}</a>
          ))
        ) : (
          <p>No hay datos disponibles o el formato es incorrecto.</p>
        )}
      </div>
    </>
  )
}
