'use client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react';
import Swal from 'sweetalert2';

interface Props {
  setReload?: React.Dispatch<React.SetStateAction<number>>;
  setRespuesta: React.Dispatch<React.SetStateAction<string | null>>;
}

export default function CrearCategoria({ setReload }: Props) {
  const [categoria, setCategoria] = useState<string | null>(null);


  interface Categoria {
    categoria: string;
  }

  const handleGuardar = async ({ categoria }: Categoria) => {

    const fetchData = async () => {
      try {

        const response = await fetch('http://localhost:8000/api/categorias/crear', {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            categoria: categoria,
          }),
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || response.statusText);
        }

        if (data.status == 1) {
          setReload?.((prev) => prev + 1);
          Swal.fire({
            title: 'Éxito',
            text: data.message,
            icon: 'success',
            timer: 2000,
            showConfirmButton: false,
          });
        } else {
          Swal.fire({
            title: 'Error',
            text: data.message,
            icon: 'error',
          });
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
          Swal.fire('Error', 'Ya existe una categoria con ese nombre.', 'error');
        } else {
          Swal.fire('Error', 'Hubo un error al guardar los datos', 'error');
        };
      }
    };
    fetchData();
  }

  return (
    <div className='flex'>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleGuardar({ categoria: categoria || "" });
        }}
      >
        <h2>Crear Categoria</h2>

        <Input
          placeholder='Nombre de la categoria'
          className='w-300 mt-30 h-30'
          onChange={(e) => setCategoria(e.target.value)}
          required />
        <Button
          variant="boton"
          size="boton"
          className="mt-20"
          type="submit" >
          Crear Categoria
        </Button>
      </form>
    </div>
  )
}
