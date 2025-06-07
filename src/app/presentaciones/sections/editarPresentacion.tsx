import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button";
import Swal from 'sweetalert2';

interface Props {
  activa: { id: number; nombre: string; estado: number };
  setActiva: React.Dispatch<React.SetStateAction<{ id: number; nombre: string; estado: number }>>;
  setReload?: React.Dispatch<React.SetStateAction<number>>;

}

export default function EditarPresentacion({ activa, setActiva, setReload }: Props) {

  interface Presentacion {
    id: number;
    presentacion: string;
    estado: number;
  }

  const handleGuardar = async ({ id, presentacion, estado }: Presentacion) => {

    const fetchData = async () => {
      try {

        const response = await fetch('http://localhost:8000/api/presentaciones/editar', {
          method: 'PUT',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            id: id,
            presentacion: presentacion,
            estado: estado,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json(); // <-- leer detalle del error
          throw new Error(errorData.message || response.statusText);
        }

        const data = await response.json();
        if (data.status == 1) {
          Swal.fire({
            icon: 'success',
            title: 'Éxito',
            text: data.message,
            timer: 3000,
            showConfirmButton: false,
          });
          setReload?.((prev) => prev + 1);
          setTimeout(() => {
            setActiva({ id: 0, nombre: "", estado: 0 });
          }, 5000);
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: data.message,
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
          Swal.fire('Error', 'Ya existe una presentación con ese nombre.', 'error');
        } else {
          Swal.fire('Error', 'Hubo un error al guardar los datos', 'error');
        }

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

