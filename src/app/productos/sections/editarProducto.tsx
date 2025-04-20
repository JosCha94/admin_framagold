import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Textarea } from "@/components/ui/textarea";
import BorrarAgregarCategorias from "./borrarAgregarCategorias";

interface Props {
  activa: { id: number; nombre: string; descripcion: string; estado: number };
  setActiva: React.Dispatch<React.SetStateAction<{ id: number; nombre: string; descripcion: string; estado: number }>>;
  setReload?: React.Dispatch<React.SetStateAction<number>>;
  categoria: { id: number; nombre: string; }[];
}

export default function EditarProducto({ activa, setActiva, setReload, categoria }: Props) {
  const { loged } = useAuth();
  const [respuesta, setRespuesta] = useState<string | null>(null);

  interface Producto {
    id: number;
    nombre: string;
    descripcion: string;
    estado: number;
  }

  const handleGuardar = async ({ id, nombre, descripcion, estado }: Producto) => {

    const fetchData = async () => {
      try {

        const response = await fetch('http://127.0.0.1:8000/api/productos/editar', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${loged?.token}`
          },
          body: JSON.stringify({

            id: id,
            producto: nombre,
            descripcion: descripcion,
            estado: estado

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
          setActiva({ id: 0, nombre: "", descripcion: "", estado: 0 });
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
        <h2 className="pl-150">Editar Producto</h2>
        <div>
          <Label htmlFor="nombre" className="mt-25 text-18">Producto</Label>
          <Input
            id="nombre"
            className="h-30 mt-8"
            type="text"
            value={activa.nombre}
            onChange={(e) => setActiva({ ...activa, nombre: e.target.value })}
          />
        </div>

        <div>
          <Label htmlFor="descripcion" className="mt-25 text-18">Descripcion</Label>
          <Textarea
            id="descripcion"
            className="h-30 mt-8"
            value={activa.descripcion}
            onChange={(e) => setActiva({ ...activa, descripcion: e.target.value })}
          />
        </div>

        <div className="w-full flex justify-between">
          <div>
            <Label htmlFor="estados" className="mt-20 text-18">Estados</Label>
            <RadioGroup
              id="estados"
              value={String(activa.estado)}
              className="mt-8 grid gap-10"
              onValueChange={(value) => setActiva({ ...activa, estado: parseInt(value) })}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem className="h-20 w-20" value="0" id="0" />
                <Label className="text-20" htmlFor="0">Desactivado</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem className="h-20 w-20" value="1" id="1" />
                <Label className="text-20" htmlFor="1">Activado</Label>
              </div>
            </RadioGroup >

            <Button
              className="mt-20"
              variant="boton"
              size="boton"
              onClick={() => handleGuardar({ id: activa.id, nombre: activa.nombre, descripcion: activa.descripcion, estado: activa.estado })} >
              Guardar Cambios
            </Button>

            {
              respuesta && (
                <div className="mt-20">
                  <h2 className="text-20">{respuesta}</h2>
                </div>
              )
            }
          </div>
          <div>
            <Label className="mt-20 mb-8 text-18">Categorias</Label>
            <BorrarAgregarCategorias categoria={categoria} id={activa.id} />
          </div>

        </div>



      </>
    ) : ('')

  )
}

