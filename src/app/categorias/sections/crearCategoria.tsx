'use client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react';
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';

interface Props {
  setReload?: React.Dispatch<React.SetStateAction<number>>;

}

export default function CrearCategoria({ setReload }: Props) {
  const [categoria, setCategoria] = useState<string | null>(null);

  const router = useRouter();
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
          if (response.status === 401) {
            Swal.fire({
              icon: 'error',
              title: 'Error',
              text: 'Sesión expirada. Inicie sesión para continuar.',
              confirmButtonText: 'Aceptar'
            }).then((result) => {
              if (result.isConfirmed) {
                router.push('/');
              }
            });
            return;
          }
          if (response.status === 403) {
            Swal.fire({
              icon: 'error',
              title: 'Error',
              text: 'No tiene permisos para realizar esta acción.',
              confirmButtonText: 'Aceptar'
            });
            return;
          }
          if (data.code === '23000') {
            Swal.fire({
              icon: 'error',
              title: 'Error',
              text: 'Ya existe una categoria con ese nombre.',
              confirmButtonText: 'Aceptar'
            });
            return;
          }
          throw new Error(data.message || response.statusText);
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
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Ocurrió un error inesperado.',
          confirmButtonText: 'Aceptar'
        });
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
