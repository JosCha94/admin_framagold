'use client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react';
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';
import { useAuth } from "@/context/AuthContext";

interface Props {
  setReload?: React.Dispatch<React.SetStateAction<number>>;

}
interface CustomError {
  status?: number;
  message?: string;
  code?: string;
}

export default function CrearCategoria({ setReload }: Props) {
  const [categoria, setCategoria] = useState<string | null>(null);

  const { setLoged } = useAuth();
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
          throw {
            status: response.status,
            message: data.message || response.statusText,
            code: data.code || null,
          };
        }

        Swal.fire({
          icon: 'success',
          title: 'Éxito',
          text: data.message,
          timer: 2000,
          showConfirmButton: false,
        });
        setCategoria(null);
        setReload?.((prev) => prev + 1);
      } catch (error) {
        console.error('Error:', error);
        const err = error as CustomError;

        if (err.status === 401) {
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

        if (err.status === 403) {
          Swal.fire('Error', 'No tiene permisos para realizar esta acción.', 'error');
          return;
        }

        if (err.code === '23000') {
          Swal.fire('Error', 'Ya existe una categoría con ese nombre.', 'error');
          return;
        }

        Swal.fire('Error', 'Ocurrió un error inesperado', 'error');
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
          value={categoria || ''}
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
