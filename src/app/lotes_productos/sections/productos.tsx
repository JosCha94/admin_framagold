'use client '
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  estado: number;
  categoria: number;
}

interface ProductosProps {
  setBuscarProductos: React.Dispatch<React.SetStateAction<string>>;
  buscarProductos: string;
  categoriaId: number;
  setProductoId: React.Dispatch<React.SetStateAction<number | null>>;
  productoId: number | null;
  setProductos: React.Dispatch<React.SetStateAction<{ id: number; nombre: string; descripcion: string; estado: number; categoria: number }[]>>;
  productos: Producto[];
  setEditarProducto: React.Dispatch<React.SetStateAction<boolean>>;
  editarProducto?: boolean;
  reload?: number;
  setRespuesta: React.Dispatch<React.SetStateAction<string | null>>;
}

export default function Productos({ setBuscarProductos, buscarProductos, categoriaId, setProductoId, productoId, setProductos, productos, setEditarProducto, editarProducto, reload, setRespuesta }: ProductosProps) {

  const [productosFiltrados, setProductosFiltrados] = useState<Producto[]>([]);

  // Obtener productos de la API
  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        const res = await fetch(`http://127.0.0.1:8000/api/productos/listar`, {
          headers: {
            'Content-Type': 'application/json',
          }
        });

        if (!res.ok) {
          const errorData = await res.json(); // <-- leer detalle del error
          console.error('Error del servidor:', errorData);
          throw new Error(errorData.message || res.statusText);
        }

        const jsondata = await res.json();
        setProductos(jsondata.data);
      } catch (error) {
        console.error('Error:', error);
        setRespuesta("Ocurrio un error al listar los producto");
        setTimeout(() => {
          setRespuesta(null);
        }, 2000);
      }
    };
    obtenerProductos();
  }, [reload]);

  useEffect(() => {
    let filtrados = [...productos];

    // filtro por categoria
    if (categoriaId !== 999) {
      filtrados = productos.filter((producto: Producto) => producto.categoria === categoriaId);
    } else {
      const uniqueNames = new Set();
      filtrados = productos.filter((producto: Producto) => {
        if (!uniqueNames.has(producto.nombre)) {
          uniqueNames.add(producto.nombre);
          return true;
        }
        return false;
      });
    }

    // filtro por busqueda
    if (buscarProductos) {
      filtrados = filtrados.filter(
        (producto) => producto.nombre.toLowerCase().includes(buscarProductos.toLowerCase())
      );
    }

    setProductosFiltrados(filtrados);
  }, [categoriaId, productos, buscarProductos]); // Dependencias actualizadas

  return (
    <div className="container py-25">
      <h2 className="text-center">Productos</h2>
      <Input
        type="text"
        placeholder="Buscar producto..."
        value={buscarProductos}
        onChange={(e) => setBuscarProductos(e.target.value)}
        className="h-30 w-auto"
      />
      <div className="flex flex-wrap justify-around gap-20 w-fit mt-25 mx-auto">
        {productosFiltrados.length > 0 ? (
          productosFiltrados.map((item, index) => (
            <Button
              key={index}
              variant="boton3"
              size={"boton"}
              className={`${item.id == productoId ? "ring-2" : ""}`}
              onClick={() => {
                setProductoId(item.id);
              }}
            >
              <h3>{item.nombre}</h3>
            </Button>
          ))
        ) : (
          <p>Cargando productos ...</p>
        )}
      </div>


      <div className='flex mt-40'>
        {categoriaId ? (
          <Button
            className='w-[50%]'
            variant="boton"
            size="boton"
            type="submit">
            Crear producto
          </Button>
        ) : ('')}
        {productoId ? (
          <>
            <Button
              onClick={() => setEditarProducto(!editarProducto)}
              className='w-[50%]'
              variant="boton"
              size="boton"
              type="submit">
              {editarProducto == true ? 'Ocultar ' : ''}Editar producto
            </Button>
            <Button
              className='w-[50%]'
              variant="boton"
              size="boton"
              type="submit">
              Ver Lotes
            </Button>
          </>
        ) : ('')}
      </div>

    </div>
  );
}


