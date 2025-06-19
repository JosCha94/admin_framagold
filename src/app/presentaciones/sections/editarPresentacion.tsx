import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button";
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';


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
  const router = useRouter();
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
          timer: 3000,
          showConfirmButton: false,
        });
        setReload?.((prev) => prev + 1);
        setTimeout(() => {
          setActiva({ id: 0, nombre: "", estado: 0 });
        }, 5000);
      } catch (error) {
        console.error('Error:', error);
      }
    };
    fetchData();
  }


  return (

    activa.id !== 0 ? (
      <>
        <h2 className="md:pl-150 flex md:justify-start justify-center">Editar Presentación</h2>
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

