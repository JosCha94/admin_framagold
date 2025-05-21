import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import Swal from 'sweetalert2';

interface Props {
  activa: { id: number; nombre: string; estado: number };
  setActiva: React.Dispatch<React.SetStateAction<{ id: number; nombre: string; estado: number }>>;
  setReload?: React.Dispatch<React.SetStateAction<number>>;
  setRespuesta: React.Dispatch<React.SetStateAction<string | null>>;
}

export default function EditarPresentacion({ activa, setActiva, setReload, setRespuesta }: Props) {
  const { loged } = useAuth();

  interface Presentacion {
    id: number;
    presentacion: string;
    estado: number;
  }

  const handleGuardar = async ({ id, presentacion, estado }: Presentacion) => {

    const fetchData = async () => {
      try {

        const response = await fetch('http://127.0.0.1:8000/api/presentaciones/editar', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${loged?.token}`
          },
          body: JSON.stringify({
            id: id,
            presentacion: presentacion,
            estado: estado,
          }),
        });

        if (!response.ok) {
          setRespuesta('Hubo un error al guardar los datos');
          setTimeout(() => {
            setRespuesta(null);
          }, 2000);
          const errorData = await response.json(); // <-- leer detalle del error
          throw new Error(errorData.message || response.statusText);
        }

        const data = await response.json();
        setRespuesta(data.message);
        setReload?.((prev) => prev + 1);
        setTimeout(() => {
          setRespuesta(null);
        }, 2000);
        setTimeout(() => {
          setActiva({ id: 0, nombre: "", estado: 0 });
        }, 5000);

      } catch (error) {
        console.error('Error:', error);
        Swal.fire('Error', 'Hubo un error al guardar los datos', 'error');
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

        <RadioGroup
          value={String(activa.estado)}
          className="mt-20 grid gap-10"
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
          variant="boton"
          size="boton"
          className="mt-20"
          onClick={() => handleGuardar({ id: activa.id, presentacion: activa.nombre, estado: activa.estado })} >
          Guardar Cambios
        </Button>
      </>
    ) : ('')

  )
}

