'use client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react';
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';

interface Props {
  setReload?: React.Dispatch<React.SetStateAction<number>>;
  setRespuesta: React.Dispatch<React.SetStateAction<string | null>>;
}

export default function CrearPresentacion({ setReload }: Props) {
  const [presentacion, setPresentacion] = useState<string | null>(null);
  interface Presentacion {
    presentacion: string;
  }
  const router = useRouter();
  const handleGuardar = async ({ presentacion }: Presentacion) => {

    const fetchData = async () => {
      try {

        const response = await fetch('http://localhost:8000/api/presentaciones/crear', {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            presentacion: presentacion,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json(); // <-- leer detalle del error
          throw new Error(errorData.message || response.statusText);
        }

        const data = await response.json();
        switch (data.status) {
          case 1:
            Swal.fire({
              icon: 'success',
              title: 'Éxito',
              text: data.message,
              timer: 2000,
              showConfirmButton: false,
            });
            setReload?.((prev) => prev + 1);
            break;
          case 1062:
            Swal.fire('Error', 'Ya existe un presentación con ese nombre.', 'error');
            break;
          default:
            Swal.fire('Error', data.message, 'error');
            break;
        }
      } catch (error) {
        console.error('Error:', error);
        if (
          typeof error === 'object' &&
          error !== null &&
          'message' in error &&
          typeof (error as { message?: string }).message === 'string' &&
          (error as { message?: string }).message?.includes('No autenticado')
        ) {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Inicie session para continuar',
            timer: 2000,
            showConfirmButton: false,
          });
          router.push('/');
        } else {
          Swal.fire('Error', 'Hubo un error al guardar los datos', 'error');
        }
      }
    };
    fetchData();
  }

  return (
    <div className='flex'>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleGuardar({ presentacion: presentacion || "" });
        }}
      >
        <h2>Crear Presentación</h2>

        <Input
          placeholder='Nombre de la presentación'
          className='w-300 mt-30 h-30'
          onChange={(e) => setPresentacion(e.target.value)}
          required />
        <Button
          variant="boton"
          size="boton"
          className='mt-20'
          type='submit' >
          Crear Presentación
        </Button>
      </form>
    </div>
  )
}
