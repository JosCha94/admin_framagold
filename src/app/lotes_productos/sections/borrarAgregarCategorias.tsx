import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';

interface Props {
  categorias: { id: number; nombre: string }[];
  productoId: number | null;
  productos: { id: number, nombre: string, descripcion: string, estado: number, categoria: number }[];
  setReload?: React.Dispatch<React.SetStateAction<number>>;
}
interface CustomError {
  status?: number;
  message?: string;
  code?: string;
}
export default function BorrarAgregarCategorias({ categorias, productoId, productos, setReload }: Props) {
  const [cat, setCat] = useState<{ id_Categoria: number }[]>([]);
  const [selectCategoria, setSelectCategoria] = useState('');

  const router = useRouter();
  useEffect(() => {
    const categoriasProducto = productos
      .filter((producto) => producto.id === productoId)
      .map((producto) => ({ id_Categoria: producto.categoria }));

    setCat(categoriasProducto);
  }, [productoId, productos]);

  const { setLoged } = useAuth();

  const handleEliminar = async (id_Categoria: number, id_Producto: number) => {
    try {
      const response = await fetch("http://localhost:8000/api/categoriasProductos/delete", {
        method: "DELETE",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          categoria: id_Categoria,
          producto: id_Producto,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw {
          status: response.status,
          message: data?.message || response.statusText,
          code: data?.code || undefined,
        } satisfies CustomError;
      }

      // Actualiza el estado después de eliminar
      setCat((prevData) => prevData.filter((item) => item.id_Categoria !== id_Categoria));
      setReload?.((prev) => prev + 1);

      Swal.fire({
        icon: 'success',
        title: 'Éxito',
        text: data.message,
        timer: 2000,
        showConfirmButton: false,
      });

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

      if (err?.status === 403) {
        Swal.fire('Error', 'No tiene permisos para realizar esta acción.', 'error');
        return;
      }

      Swal.fire('Error', err?.message || 'Ocurrió un error inesperado', 'error');
    }
  };


  const handleAgregar = async (id_Categoria: number, id_Producto: number) => {
    try {
      const response = await fetch("http://localhost:8000/api/categoriasProductos/asignar", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          categoria: id_Categoria,
          producto: id_Producto,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw {
          status: response.status,
          message: data?.message || response.statusText,
          code: data?.code,
        } satisfies CustomError;
      }

      // Actualiza el estado después de agregar
      Swal.fire({
        icon: 'success',
        title: 'Éxito',
        text: data.message,
        timer: 2000,
        showConfirmButton: false,
      });

      setCat((prevData) => [...prevData, { id_Categoria }]);
      setSelectCategoria('');
      setReload?.((prev) => prev + 1);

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

      if (err?.status === 403) {
        Swal.fire('Error', 'No tiene permisos para realizar esta acción.', 'error');
        return;
      }

      if (err?.code === '23000') {
        Swal.fire('Error', 'Ya está este producto asignado a esa categoría.', 'error');
        return;
      }

      Swal.fire('Error', err?.message || 'Ocurrió un error inesperado.', 'error');
    }
  };


  return (
    <>
      <p className="font-semibold mt-20 text-18 text-center">Categorias</p>
      <div className="flex flex-col gap-30 mt-5">
        <div>
          {categorias
            .filter((item) => cat.some((d) => d.id_Categoria === item.id))
            .map((item) => (
              <div key={item.id} className="flex flex-col justify-center">
                <p className="text-14 text-center">{item.nombre}</p>
                <Button
                  variant="boton2"
                  size="boton"
                  onClick={() => productoId !== null && handleEliminar(item.id, productoId)}
                >
                  Eliminar Categoria
                </Button>
              </div>
            ))}
        </div>
        <div>
          <Select onValueChange={(value) => setSelectCategoria(value)}
            defaultValue={selectCategoria}>
            <SelectTrigger className="w-180 h-30">
              <SelectValue placeholder="Categorias" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectGroup>
                <SelectLabel>Categorias</SelectLabel>
                {categorias.map((item) => (
                  <SelectItem key={item.id} value={item.id.toString()} className="cursor-pointer">
                    {item.nombre}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <Button variant="boton" size="boton" className="mt-10"
            onClick={() => productoId !== null && handleAgregar(Number(selectCategoria), productoId)} disabled={!selectCategoria}
          >
            Agregar Categoria
          </Button>
        </div>
      </div>

    </>
  );
}