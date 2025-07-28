'use client'
import { useEffect, useState } from 'react'
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';
import { obtenerProveedores } from '@/lib/apis';
import { useAuth } from "@/context/AuthContext";

interface Props {
  setActiva: React.Dispatch<React.SetStateAction<{ id: number; ruc: string; razon_social: string; contacto: string; email: string; telefono: string; logo: File | null; estado: number; }>>;
  reload?: number;
}

interface CustomError {
  status?: number;
  message?: string;
}
export default function ListarProveedores({ setActiva, reload }: Props) {
  interface Item {
    id: number;
    ruc: string;
    razon_social: string;
    contacto: string;
    email: string;
    telefono: string;
    logo: File | null;
    estado: number;
  }

  const { setLoged } = useAuth();
  const router = useRouter();
  const [data, setData] = useState<Item[]>([]);

  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const resultado = await obtenerProveedores();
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
            onClick={() => setActiva({ id: item.id, ruc: item.ruc, razon_social: item.razon_social, contacto: item.contacto, email: item.email, telefono: item.telefono, logo: item.logo, estado: item.estado })}>{item.razon_social}</a>
        ))
      ) : (
        <p>No hay datos disponibles o el formato es incorrecto.</p>
      )}
    </div>
  )
}
