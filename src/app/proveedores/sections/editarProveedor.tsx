import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button";
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';
import { useAuth } from "@/context/AuthContext";
import Image from "next/image";
import { useState } from "react";

interface Props {
  activa: { id: number; ruc: string; razon_social: string; contacto: string; email: string; telefono: string; logo: File | null; estado: number; };
  setActiva: React.Dispatch<React.SetStateAction<{ id: number; ruc: string; razon_social: string; contacto: string; email: string; telefono: string; logo: File | null; estado: number; }>>;
  setReload?: React.Dispatch<React.SetStateAction<number>>;
}

interface CustomError {
  status?: number;
  message?: string;
  code?: string;
}

export default function EditarProveedor({ activa, setActiva, setReload }: Props) {
  interface Proveedor {
    id: number;
    contacto: string;
    email: string;
    telefono: string;
    estado: number;
    logo?: File | null;
  }

  const { setLoged } = useAuth();
  const router = useRouter();
  const [cambioLogo, setCambioLogo] = useState(false);

  const handleGuardar = async (proveedor: Proveedor) => {
    const fetchData = async () => {
      try {
        const formData = new FormData();
        formData.append('id', proveedor.id.toString());
        formData.append('contacto', proveedor.contacto);
        formData.append('email', proveedor.email);
        formData.append('telefono', proveedor.telefono);
        formData.append('estado', proveedor.estado.toString());
        formData.append('cambio', cambioLogo.toString());

        // IMPORTANTE: Añadir el campo _method para que Laravel interprete la petición como PUT
        formData.append('_method', 'PUT');

        if (proveedor.logo) {
          formData.append('logo', proveedor.logo);
        }

        console.log(proveedor.logo);

        const response = await fetch('http://localhost:8000/api/proveedores/editar', {
          method: 'POST',
          credentials: 'include',
          body: formData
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
          setActiva({ id: 0, ruc: "", razon_social: "", contacto: "", email: "", telefono: "", logo: null, estado: 0 });
          setCambioLogo(false);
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

  const handleGuardar2 = async (proveedor: Proveedor) => {

    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/proveedores/editar2', {
          method: 'PUT',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            id: proveedor.id,
            contacto: proveedor.contacto,
            email: proveedor.email,
            telefono: proveedor.telefono,
            estado: proveedor.estado,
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
          setActiva({ id: 0, ruc: "", razon_social: "", contacto: "", email: "", telefono: "", logo: null, estado: 0 });
          setCambioLogo(false);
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
          Swal.fire('Error', 'Ya existe un proveedor con ese ruc.', 'error');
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
        <h2 className="md:pl-150 flex md:justify-start justify-center">Editar Presentación</h2>
        <Input
          className="h-30 mt-25"
          type="text"
          value={activa.razon_social}
          disabled
        />
        <Input
          className="h-30 mt-20"
          type="text"
          value={activa.ruc}
          disabled
        />
        <Input
          className="h-30 mt-20"
          type="text"
          value={activa.contacto}
          onChange={(e) => setActiva({ ...activa, contacto: e.target.value })} />
        <Input
          className="h-30 mt-20"
          type="email"
          value={activa.email}
          onChange={(e) => setActiva({ ...activa, email: e.target.value })}
        />
        <Input
          className="h-30 mt-20"
          type="text"
          value={activa.telefono}
          onChange={(e) => setActiva({ ...activa, telefono: e.target.value })}
        />
        {/* Si activa.logo es una ruta de URL, puedes mostrarla así: */}
        {activa.logo && typeof activa.logo === 'string' && (
          <Image
            src={`http://localhost:8000/storage/${activa.logo}`} // Asegúrate de que esta URL sea correcta
            alt="Logo del proveedor"
            width={100}
            height={100}
            className="mt-20"
          />
        )}
        {/* Si activa.logo es un objeto File (nuevo archivo seleccionado), puedes mostrar una vista previa temporal */}
        {activa.logo instanceof File && (
          <Image
            src={URL.createObjectURL(activa.logo)}
            alt="Nuevo logo seleccionado"
            width={100}
            height={100}
            className="mt-20"
          />
        )}
        <Input
          name="logo"
          type='file'
          accept='image/*' // Solo acepta imágenes
          placeholder='Logo del proveedor'
          className='w-300 mt-30 h-30'
          onChange={(e) => {
            const file = e.target.files?.[0] || null;
            setActiva({ ...activa, logo: file });
            setCambioLogo(true);
          }}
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
          onClick={() => cambioLogo ? handleGuardar({ id: activa.id, contacto: activa.contacto, email: activa.email, telefono: activa.telefono, logo: activa.logo, estado: activa.estado }) : handleGuardar2({ id: activa.id, contacto: activa.contacto, email: activa.email, telefono: activa.telefono, logo: activa.logo, estado: activa.estado })} >
          Guardar Cambios
        </Button>
      </>
    ) : ('')
  )
}
