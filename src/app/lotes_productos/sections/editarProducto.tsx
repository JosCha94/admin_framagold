'use client'
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useEffect, useState } from "react";
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';
import { useAuth } from "@/context/AuthContext";

interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  estado: number;
}

interface Props {
  productoId: number | null;
  productos: { id: number, nombre: string, descripcion: string, estado: number, categoria: number }[];
  setReload?: React.Dispatch<React.SetStateAction<number>>;
}
interface CustomError {
  status?: number;
  message?: string;
  code?: string;
}
export default function EditarProducto({ productoId, productos, setReload }: Props) {
  const [producto, setProducto] = useState<{ id: number; nombre: string; descripcion: string; estado: number }>({ id: 0, nombre: '', descripcion: '', estado: 0 });

  useEffect(() => {
    const productoEncontrado = productos.find((producto) => producto.id === productoId);
    if (productoEncontrado) {
      setProducto({
        id: productoEncontrado.id,
        nombre: productoEncontrado.nombre,
        descripcion: productoEncontrado.descripcion,
        estado: productoEncontrado.estado,
      });
    }
  }, [productoId, productos]);


  const { setLoged } = useAuth();
  const router = useRouter();

  const handleGuardar = async ({ id, nombre, descripcion, estado }: Producto) => {

    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/productos/editar', {
          method: 'PUT',
          credentials: "include",
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            id,
            producto: nombre,
            descripcion,
            estado,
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

        Swal.fire({
          icon: 'success',
          title: 'Éxito',
          text: data.message,
          timer: 2000,
          showConfirmButton: false,
        });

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
          Swal.fire('Error', 'Ya existe un producto con ese nombre.', 'error');
          return;
        }

        Swal.fire('Error', 'Ocurrió un error inesperado', 'error');
      }
    };

    fetchData();
  }


  return (
    <>
      <h2 className="pl-150">Editar Producto</h2>
      <div>
        <Label htmlFor="nombre" className="mt-25 text-18">Producto</Label>
        <Input
          id="nombre"
          className="h-30 mt-8"
          type="text"
          value={producto.nombre}
          onChange={(e) => setProducto({ ...producto, nombre: e.target.value })}
        />
      </div>

      <div>
        <Label htmlFor="descripcion" className="mt-25 text-18">Descripcion</Label>
        <Textarea
          id="descripcion"
          className="h-30 mt-8"
          value={producto.descripcion}
          onChange={(e) => setProducto({ ...producto, descripcion: e.target.value })}
        />
      </div>

      <div className="w-full">
        <div>
          <Label htmlFor="estados" className="mt-20 text-18">Estado</Label>
          <RadioGroup
            id="estados"
            value={String(producto.estado)}
            className="mt-8 grid gap-10"
            onValueChange={(value) => setProducto({ ...producto, estado: parseInt(value) })}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem className="h-20 w-20" value="0" id="0" />
              <Label className="text-20" htmlFor="0">Desactivado</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem className="h-20 w-20" value="1" id="1" />
              <Label className="text-20" htmlFor="1">Activado</Label>
            </div>
          </RadioGroup >

          <Button
            className="mt-20"
            variant="boton"
            size="boton"
            onClick={() => handleGuardar({ id: producto.id, nombre: producto.nombre, descripcion: producto.descripcion, estado: producto.estado })} >
            Guardar Cambios
          </Button>
        </div>
      </div >
    </>
  )
}

