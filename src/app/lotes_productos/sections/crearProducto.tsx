'use client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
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

interface Props {
  setReload?: React.Dispatch<React.SetStateAction<number>>;
  categorias: { id: number; nombre: string }[];
}

export default function CrearProducto({ setReload, categorias }: Props) {
  const [item, setItem] = useState<{ nombre: string; descripcion: string; categoria: number }>({
    nombre: '',
    descripcion: '',
    categoria: 0,
  });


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
            nombre: nombre,
            descripcion: descripcion,
            categoria: categoria,
          }),
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || response.statusText);
        }

        if (data.status == 1) {
          Swal.fire({
            icon: 'success',
            title: 'Éxito',
            text: data.message,
            timer: 2000,
            showConfirmButton: false,
          });
          setReload?.((prev) => prev + 1);
        } else {
          if (data.message.includes('1062')) {
            Swal.fire('Error', 'Ya existe un producto con ese nombre.', 'error');
          } else {
            Swal.fire('Error', data.message, 'error');
          }
        }
      } catch (error) {
        console.error('Error:', error);
        if (
          typeof error === 'object' &&
          error !== null &&
          'message' in error &&
          typeof (error as { message?: string }).message === 'string' &&
          (error as { message?: string }).message?.includes('1062')
        ) {
          Swal.fire('Error', 'Ya existe una presentación con ese nombre.', 'error');
        } else {
          Swal.fire('Error', 'Hubo un error al guardar los datos', 'error');
        }
      }
    };
    fetchData();
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleGuardar({ nombre: item.nombre, descripcion: item.descripcion, categoria: item.categoria });
      }}
    >
      <h2>Crear Producto</h2>
      <div className='w-full flex justify-between items-end'>
        <Input
          placeholder='Nombre del producto'
          className='w-300 mt-30 h-30'
          onChange={(e) => setItem({ ...item, nombre: e.target.value })}
          required />
        <Textarea
          placeholder='Descripcion del producto'
          className='w-300 mt-30 h-30'
          onChange={(e) => setItem({ ...item, descripcion: e.target.value })}
          required />

        <Select
          onValueChange={(value) => setItem({ ...item, categoria: Number(value) })}
          required
        >
          <SelectTrigger className="w-180 h-30">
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
