'use client '
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Swal from 'sweetalert2';
import { obtenerProductos } from '@/lib/apis';
import { useRouter } from 'next/navigation';
import { useAuth } from "@/context/AuthContext";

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
  verLotes: boolean;
  setVerLotes: React.Dispatch<React.SetStateAction<boolean>>;
  crearProducto: boolean;
  setCrearProducto: React.Dispatch<React.SetStateAction<boolean>>;
}

interface CustomError {
  status?: number;
  message?: string;
}

export default function Productos({ setBuscarProductos, buscarProductos, categoriaId, setProductoId, productoId, setProductos, productos, setEditarProducto, editarProducto, reload, verLotes, setVerLotes, crearProducto, setCrearProducto }: ProductosProps) {


  const { setLoged, loged } = useAuth();
  const router = useRouter();
  const [productosFiltrados, setProductosFiltrados] = useState<Producto[]>([]);
  // Obtener productos de la API
  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const resultado = await obtenerProductos();
        setProductos(resultado);
      } catch (error) {
        console.error('Error:', error);
        const err = error as CustomError;

        if (err?.status === 401) {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Sesión expirada. Inicie sesión para continuar.',
            confirmButtonText: 'Aceptar'
          }).then((result) => {
            if (result.isConfirmed) {
              setLoged(null);
              router.push('/');
            }
          });
          return;
        }
        Swal.fire('Error', 'Hubo un error al listar los productos', 'error');
      }
    };

    obtenerDatos();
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
    <div className="md:container py-25">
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
              variant="blue_t"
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
        {(loged?.roles?.some(role => role == 1) || loged?.roles?.some(role => role == 6)) && (
          categoriaId ? (
            <Button
              onClick={() => setCrearProducto(!crearProducto)}
              className='w-[50%]'
              variant="blue"
              size="boton"
              type="submit"
            >
              {crearProducto === true ? 'Ocultar ' : ''}Crear producto
            </Button>
          ) : null
        )}
        {productoId ? (
          <>
            {(loged?.roles?.some(role => role == 1) || loged?.roles?.some(role => role == 6)) && (
              <Button
                onClick={() => setEditarProducto(!editarProducto)}
                className='w-[50%]'
                variant="blue"
                size="boton"
                type="submit">
                {editarProducto == true ? 'Ocultar ' : ''}Editar producto
              </Button>
            )}
            <Button
              onClick={() => setVerLotes(!verLotes)}
              className='w-[50%]'
              variant="blue"
              size="boton"
              type="submit">
              {verLotes == true ? 'Ocultar ' : ''}Ver Lotes
            </Button>
          </>
        ) : ('')}
      </div>

    </div>
  );
}


