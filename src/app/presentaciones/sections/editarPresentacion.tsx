import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface Props {
  activa: { id: number; nombre: string; estado: boolean };
  setActiva: React.Dispatch<React.SetStateAction<{ id: number; nombre: string; estado: boolean }>>;
  setReload?: React.Dispatch<React.SetStateAction<number>>;
}

export default function EditarPresentacion({ activa, setActiva, setReload }: Props) {

  const [respuesta, setRespuesta] = useState<string | null>(null);

  interface Presentacion {
    id: number;
    presentacion: string;
    estado: boolean;
  }

  const handleGuardar = async ({ id, presentacion, estado }: Presentacion) => {

    const fetchData = async () => {
      try {
        const token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOi8vMTI3LjAuMC4xOjgwMDAvYXBpL2xvZ2luX3VzZXIiLCJpYXQiOjE3NDQ5MjcyOTcsImV4cCI6MTc0NDkzMDg5NywibmJmIjoxNzQ0OTI3Mjk3LCJqdGkiOiJRYjZyTUlMMDc3WGR4Z2lhIiwic3ViIjoiMSIsInBydiI6IjIzYmQ1Yzg5NDlmNjAwYWRiMzllNzAxYzQwMDg3MmRiN2E1OTc2ZjcifQ.AClvB9ZjhpW7ms54f5vc2IWYa-OJJsLl0s1PY5koj3g"
        const response = await fetch('http://127.0.0.1:8000/api/editar_presentacion', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            id: id,
            presentacion: presentacion,
            estado: estado,
          }),
        });

        if (!response.ok) {
          throw new Error('Error al guardar los datos');
        }
        const data = await response.json();
        setRespuesta(data.message);
        setReload?.((prev) => prev + 1);
        setTimeout(() => {
          setRespuesta(null);
        }, 2000);
        setTimeout(() => {
          setActiva({ id: 0, nombre: "", estado: false });
        }, 5000);

      } catch (error) {
        console.error('Error al guardar los datos:', error);
        setRespuesta(error instanceof Error ? error.message : "Error desconocido");

      }
    };
    fetchData();
  }


  return (

    activa.id !== 0 ? (
      <>
        <h2 className="pl-150">Editar Presentación</h2>
        <Input
          className="h-30 mt-25"
          type="text"
          value={activa.nombre}
          onChange={(e) => setActiva({ ...activa, nombre: e.target.value })}
        />

        <RadioGroup defaultValue={String(activa.estado)} className="mt-20 grid gap-10">
          <div className="flex items-center space-x-2">
            <RadioGroupItem className="h-20 w-20" value="0" id="0" />
            <Label className="text-20" htmlFor="0">Desactivado</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem className="h-20 w-20" value="1" id="1" />
            <Label className="text-20" htmlFor="1">Activado</Label>
          </div>
        </RadioGroup>

        <Button
          variant="boton"
          size="boton"
          onClick={() => handleGuardar({ id: activa.id, presentacion: activa.nombre, estado: activa.estado })} >
          Guardar Cambios
        </Button>

        {respuesta && (
          <div className="mt-20">
            <h2 className="text-20">{respuesta}</h2>
          </div>
        )}
      </>
    ) : ('')

  )
}

