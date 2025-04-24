'use client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react';
import { useAuth } from "@/context/AuthContext";

interface Props {
  setReload?: React.Dispatch<React.SetStateAction<number>>;
  setRespuesta: React.Dispatch<React.SetStateAction<string | null>>;
}

export default function CrearPresentacion({ setReload, setRespuesta }: Props) {
  const { loged } = useAuth();
  const [presentacion, setPresentacion] = useState<string | null>(null);
  interface Presentacion {
    presentacion: string;
  }

  const handleGuardar = async ({ presentacion }: Presentacion) => {

    const fetchData = async () => {
      try {

        const response = await fetch('http://127.0.0.1:8000/api/presentaciones/crear', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${loged?.token}`
          },
          body: JSON.stringify({
            presentacion: presentacion,
          }),
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || 'Error al guardar los datos');
          return;
        }

        setRespuesta(data.message);
        setReload?.((prev) => prev + 1);
        setTimeout(() => {
          setRespuesta(null);
        }, 2000);
        // setTimeout(() => {
        //   setActiva({ id: 0, nombre: "", estado: false });
        // }, 5000);

      } catch (error) {
        // console.error('Error al guardar los datos:', error);
        setRespuesta(error instanceof Error ? error.message : "Error desconocido");
        setTimeout(() => {
          setRespuesta(null);
        }, 2000);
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
