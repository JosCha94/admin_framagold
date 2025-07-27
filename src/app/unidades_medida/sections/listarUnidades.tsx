'use client'
import { useEffect, useState } from 'react'
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';
import { obtenerUnidadesMedida } from '@/lib/apis';
import { useAuth } from "@/context/AuthContext";

interface Props {
  setActiva: React.Dispatch<React.SetStateAction<{ id: number; nombre: string; abreviacion: string; estado: number; }>>;
  reload?: number;
}

interface CustomError {
  status?: number;
  message?: string;
}
export default function ListarUnidades({ setActiva, reload }: Props) {
  interface Item {
    id: number;
    nombre: string;
    abreviacion: string;
    estado: number;
  }

  const { setLoged } = useAuth();
  const router = useRouter();
  const [data, setData] = useState<Item[]>([]);

  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const resultado = await obtenerUnidadesMedida();
        setData(resultado);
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
        Swal.fire('Error', 'Hubo un error al listar las presentaciones', 'error');
      }
    };

    obtenerDatos();

  }, [reload]);
  return (

    <div className='grid grid-cols-2 gap-15'>
      {Array.isArray(data) ? (
        data.map((item, index) => (
          <a title='Clic para editar' key={index} className={`text-20 decoration-none cursor-pointer ${item.estado === 0 ? 'text-red-500' : ''}`}
            onClick={() => setActiva({ id: item.id, nombre: item.nombre, abreviacion: item.abreviacion, estado: item.estado })}>{item.nombre}/{item.abreviacion}</a>
        ))
      ) : (
        <p>No hay datos disponibles o el formato es incorrecto.</p>
      )}
    </div>
  )
}
