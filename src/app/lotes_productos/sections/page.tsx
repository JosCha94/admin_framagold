'use client'
import { useEffect, useState } from "react";
import Categorias from "./categorias";
import Lotes from "./lotes";
import Productos from "./productos";
import EditarProducto from "./editarProducto";
import BorrarAgregarCategorias from "./borrarAgregarCategorias";
import CrearProducto from "./crearProducto";
import { obtenerCategorias } from '@/lib/apis';
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';
import { useAuth } from "@/context/AuthContext";

interface CustomError {
  status?: number;
  message?: string;
}

export default function PageLotesProductos() {

  const [categoriaId, setCategoriaId] = useState<number | null>(null);
  const [productoId, setProductoId] = useState<number | null>(null);
  const [productos, setProductos] = useState<{ id: number, nombre: string, descripcion: string, estado: number, categoria: number }[]>([]);
  const [buscarProductos, setBuscarProductos] = useState("");
  const [categorias, setCategorias] = useState<{ id: number; nombre: string; }[]>([]);
  const [editarProducto, setEditarProducto] = useState(false)
  const [crearProducto, setCrearProducto] = useState(false)
  const [verLotes, setVerLotes] = useState(false);
  const [reload, setReload] = useState(0);
  const { setLoged, loged } = useAuth();
  const router = useRouter();

  useEffect(() => {

    const obtenerDatos = async () => {
      // if (loged?.roles?.some(role => role == 1) && loged?.roles?.some(role => role == 6)) {
      //   return;
      // }
      if (!loged?.roles?.some(role => role == 1) && !loged?.roles?.some(role => role == 5) && !loged?.roles?.some(role => role == 6)) {
        return;
      }
      try {
        const resultado = await obtenerCategorias();
        setCategorias(resultado.map((cat: { id: number; nombre: string }) => ({
          id: cat.id,
          nombre: cat.nombre,
        })));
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
        Swal.fire('Error', 'Hubo un error al listar las categorías', 'error');
      }
    };
    obtenerDatos();
  }, []);

  if (!loged?.roles?.some(role => role == 1) && !loged?.roles?.some(role => role == 5) && !loged?.roles?.some(role => role == 6)) {
    return;
  }
  return (
    <>
      <section className="container py-30 min-h-screen max-h-auto">
        <div className="grid grid-cols-1 gap-15 md:grid-cols-5 ">
          <div className={`${editarProducto != false ? "col-span-3" : crearProducto != false ? "col-span-3" : "col-span-5"}`}>
            <Categorias
              setCategoriaId={setCategoriaId}
              setProductoId={setProductoId}
              categoriaId={categoriaId}
              setBuscarProductos={setBuscarProductos}
              categorias={categorias}
            />

            {categoriaId && (
              <Productos
                setBuscarProductos={setBuscarProductos}
                buscarProductos={buscarProductos}
                categoriaId={categoriaId!}
                setProductoId={setProductoId}
                productoId={productoId}
                setProductos={setProductos}
                productos={productos}
                setEditarProducto={setEditarProducto}
                editarProducto={editarProducto}
                reload={reload}
                verLotes={verLotes}
                setVerLotes={setVerLotes}
                crearProducto={crearProducto}
                setCrearProducto={setCrearProducto}
              />
            )}


            {verLotes == true && productoId != null && (
              <Lotes
                productoId={productoId}
              />
            )}
          </div>
          {editarProducto != false ? (
            <div className="col-span-2">
              <EditarProducto
                productoId={productoId}
                productos={productos}
                setReload={setReload} />
              <BorrarAgregarCategorias
                categorias={categorias}
                productoId={productoId}
                productos={productos}
                setReload={setReload} />
            </div>
          ) : ('')}
          {crearProducto != false ? (
            <div className="col-span-2">
              <CrearProducto
                setReload={setReload}
                categorias={categorias}
              />
            </div>
          ) : ('')}
        </div>

      </section>
    </>
  );
}

