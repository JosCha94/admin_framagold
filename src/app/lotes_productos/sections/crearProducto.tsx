'use client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { useRouter } from 'next/navigation';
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
import { useAuth } from "@/context/AuthContext";

interface Props {
  setReload?: React.Dispatch<React.SetStateAction<number>>;
  categorias: { id: number; nombre: string }[];
}
interface CustomError {
  status?: number;
  message?: string;
  code?: string;
}
export default function CrearProducto({ setReload, categorias }: Props) {
  const [item, setItem] = useState<{ nombre: string; descripcion: string; categoria: number }>({
    nombre: '',
    descripcion: '',
    categoria: 0,
  });

  const { setLoged } = useAuth();
  const router = useRouter();

  interface Producto {
    nombre: string;
    descripcion: string;
    categoria: number;
  }

  const handleGuardar = async ({ nombre, descripcion, categoria }: Producto) => {

    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/productos/crear', {
          method: 'POST',
          credentials: "include",
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            nombre,
            descripcion,
            categoria,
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

        setItem({ nombre: '', descripcion: '', categoria: 0 });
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
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleGuardar({ nombre: item.nombre, descripcion: item.descripcion, categoria: item.categoria });
      }}
    >
      <h2>Crear Producto</h2>
      <div className='w-full grid md:grid-cols-2 grid-cols-1 gap-10 justify-between items-end'>
        <Input
          placeholder='Nombre del producto'
          className='w-full mt-10 h-30'
          onChange={(e) => setItem({ ...item, nombre: e.target.value })}
          value={item.nombre}
          required />
        <Textarea
          placeholder='Descripcion del producto'
          className='w-full mt-10 h-30'
          onChange={(e) => setItem({ ...item, descripcion: e.target.value })}
          value={item.descripcion}
          required />

        <Select
          onValueChange={(value) => setItem({ ...item, categoria: Number(value) })}
          value={item.categoria === 0 ? '' : String(item.categoria)}
          required
        >
          <SelectTrigger className="w-full h-30">
            <SelectValue placeholder="Categorias" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup className='bg-white'>
              <SelectLabel >Categorias</SelectLabel>
              {categorias.map((cat) => (
                <SelectItem key={cat.id} value={String(cat.id)}>
                  {cat.nombre}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className='flex'>
        <Button
          className='mt-20'
          variant="boton"
          size="boton"
          type="submit">
          Crear producto
        </Button>
      </div>

    </form>
  )
}
