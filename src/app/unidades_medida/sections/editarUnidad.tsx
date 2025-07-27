import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button";
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';
import { useAuth } from "@/context/AuthContext";

interface Props {
  activa: { id: number; nombre: string; abreviacion: string; estado: number };
  setActiva: React.Dispatch<React.SetStateAction<{ id: number; nombre: string; abreviacion: string; estado: number }>>;
  setReload?: React.Dispatch<React.SetStateAction<number>>;

}
interface CustomError {
  status?: number;
  message?: string;
  code?: string;
}
export default function EditarUnidad({ activa, setActiva, setReload }: Props) {

  interface Presentacion {
    id: number;
    presentacion: string;
    abreviacion: string;
    estado: number;
  }

  const { setLoged } = useAuth();
  const router = useRouter();
  const handleGuardar = async ({ id, presentacion, abreviacion, estado }: Presentacion) => {

    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/unidades_medida/editar', {
          method: 'PUT',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            id: id,
            presentacion: presentacion,
            abreviacion: abreviacion,
            estado: estado,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw {
            status: response.status,
            message: data?.message || response.statusText,
            code: data?.code || undefined,
          } satisfies CustomError;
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
          setActiva({ id: 0, nombre: "", abreviacion: "", estado: 0 });
        }, 5000);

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

        if (err?.status === 403) {
          Swal.fire('Error', 'No tiene permisos para realizar esta acción.', 'error');
          return;
        }

        if (err?.code === '23000') {
          Swal.fire('Error', 'Ya existe una presentación con ese nombre.', 'error');
          return;
        }

        Swal.fire('Error', 'Ocurrió un error inesperado', 'error');
      }
    };
    fetchData();
  }


  return (

    activa.id !== 0 ? (
      <>
        <h2 className="md:pl-150 flex md:justify-start justify-center">Editar Unidad de Medida</h2>
        <Input
          className="h-30 mt-25"
          type="text"
          value={activa.nombre}
          onChange={(e) => setActiva({ ...activa, nombre: e.target.value })}
        />
        <Input
          className="h-30 mt-25"
          type="text"
          value={activa.abreviacion}
          onChange={(e) => setActiva({ ...activa, abreviacion: e.target.value })}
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
          variant="blue"
          size="boton"
          className="mt-20"
          onClick={() => handleGuardar({ id: activa.id, presentacion: activa.nombre, abreviacion: activa.abreviacion, estado: activa.estado })} >
          Guardar Cambios
        </Button>
      </>
    ) : ('')

  )
}

