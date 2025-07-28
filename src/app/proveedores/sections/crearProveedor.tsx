'use client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState, useEffect } from 'react'; // Importar useEffect
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';
import { useAuth } from "@/context/AuthContext";
import Image from "next/image"; // Importar el componente Image de Next.js

interface Props {
  setReload?: React.Dispatch<React.SetStateAction<number>>;
}

interface CustomError {
  status?: number;
  message?: string;
  code?: string;
}

interface Proveedor {
  ruc: string;
  razon_social: string;
  contacto: string;
  email: string;
  telefono: string;
  logo?: File | null;
}

export default function CrearProveedor({ setReload }: Props) {
  const [ruc, setRuc] = useState('20554848720');
  const [pasos, setPasos] = useState(0);

  const [proveedor, setProveedor] = useState<Proveedor>({
    ruc: '',
    razon_social: '',
    contacto: '',
    email: '',
    telefono: '',
    logo: null
  });

  const [logoPreview, setLogoPreview] = useState<string | null>(null); // Estado para la URL de vista previa del logo

  const { setLoged } = useAuth();
  const router = useRouter();

  // useEffect para limpiar la URL del objeto cuando el componente se desmonte o el logo cambie
  useEffect(() => {
    if (!proveedor.logo) {
      setLogoPreview(null);
      return;
    }

    // Crear una URL de objeto para la vista previa del archivo
    const objectUrl = URL.createObjectURL(proveedor.logo);
    setLogoPreview(objectUrl);

    // Limpiar la URL del objeto cuando el componente se desmonte o el logo cambie
    return () => URL.revokeObjectURL(objectUrl);
  }, [proveedor.logo]);


  const obtenerDatosRuc = async () => {
    try {
      const res = await fetch("https://apiperu.dev/api/ruc", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.NEXT_PUBLIC_API_PERU ?? ""}`,
        },
        body: JSON.stringify({ ruc: ruc }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        console.error('Error del servidor:', errorData);
        throw new Error(errorData.message || res.statusText);
      }

      const datos = await res.json();

      if (datos.data.condicion === 'HABIDO') {
        setProveedor({
          ...proveedor,
          ruc: datos.data.ruc,
          razon_social: datos.data.nombre_o_razon_social,
        });
        setRuc('');
        setPasos(1);
      } else {
        Swal.fire('Error', 'RUC no habido o inválido.', 'error');
      }
    } catch (error) {
      console.error('Error:', error);
      Swal.fire('Error', 'Hubo un error al consultar el RUC', 'error');
    }
  }

  const handleGuardar = async (proveedor: Proveedor) => {
    const fetchData = async () => {
      try {
        const formData = new FormData();
        formData.append('ruc', proveedor.ruc);
        formData.append('razon_social', proveedor.razon_social);
        formData.append('contacto', proveedor.contacto);
        formData.append('email', proveedor.email);
        formData.append('telefono', proveedor.telefono);

        if (proveedor.logo) {
          formData.append('logo', proveedor.logo);
        }

        const response = await fetch('http://localhost:8000/api/proveedores/crear', {
          method: 'POST',
          credentials: 'include',
          body: formData,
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
          timer: 2000,
          showConfirmButton: false,
        });

        setProveedor({
          ruc: '',
          razon_social: '',
          contacto: '',
          email: '',
          telefono: '',
          logo: null
        });
        setLogoPreview(null); // Limpiar la vista previa después de guardar
        setReload?.((prev) => prev + 1);
        setTimeout(() => {
          setPasos(0);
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
    <div className='flex pb-20'>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (pasos === 0) {
            obtenerDatosRuc();
            return;
          }
          handleGuardar({
            ruc: proveedor.ruc,
            razon_social: proveedor.razon_social,
            contacto: proveedor.contacto,
            email: proveedor.email,
            telefono: proveedor.telefono,
            logo: proveedor.logo
          });
        }}
      >
        <h2 className='text-center'>Crear Proveedor</h2>

        <Input
          type="text"
          placeholder='RUC del proveedor'
          className='w-300 mt-30 h-30'
          onChange={(e) => setRuc(e.target.value)}
          value={ruc || proveedor.ruc}
          disabled={pasos === 1}
          required
        />
        {pasos === 1 && (
          <>
            <Input
              placeholder='Nombre del proveedor'
              className='w-300 mt-30 h-30'
              value={proveedor.razon_social}
              disabled={true}
              required />
            <Input
              type='text'
              placeholder='Contacto del proveedor'
              className='w-300 mt-30 h-30'
              onChange={(e) => {
                const value = e.target.value;
                const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]*$/;

                if (regex.test(value)) {
                  setProveedor({ ...proveedor, contacto: value });
                }
              }}
              value={proveedor.contacto}
              required />
            <Input
              type='email'
              placeholder='Email del proveedor'
              className='w-300 mt-30 h-30'
              onChange={(e) => setProveedor({ ...proveedor, email: e.target.value })}
              value={proveedor.email}
              required />
            <Input
              type='tel'
              placeholder='Teléfono del proveedor'
              className='w-300 mt-30 h-30'
              onChange={(e) => {
                const value = e.target.value;
                // Solo permite números (0-9) y guiones (-)
                const regex = /^[0-9-]*$/;

                if (regex.test(value)) {
                  setProveedor({ ...proveedor, telefono: value });
                }
              }}
              value={proveedor.telefono}
              required />
            <Input
              name="logo"
              type='file'
              accept='image/*' // Solo acepta imágenes
              placeholder='Logo del proveedor'
              className='w-300 mt-30 h-30'
              onChange={(e) => {
                const file = e.target.files?.[0] || null;
                setProveedor({ ...proveedor, logo: file });
              }}
            />
            {/* Mostrar la vista previa del logo si existe */}
            {logoPreview && (
              <Image
                src={logoPreview}
                alt="Vista previa del logo"
                width={100}
                height={100}
                className="mt-20"
              />
            )}
          </>
        )}
        <div className='flex gap-10'>
          <Button
            variant="blue"
            size="boton"
            className='mt-20'
            type='submit' >
            {pasos === 0 ? 'Validar ruc Proveedor' : 'Crear Proveedor'}
          </Button>
          {pasos === 1 && (
            <Button
              variant="red"
              size="boton"
              className='mt-20'
              type='button'
              onClick={() => {
                setProveedor({
                  ruc: '',
                  razon_social: '',
                  contacto: '',
                  email: '',
                  telefono: '',
                  logo: null
                });
                setLogoPreview(null);
                setRuc('');
                setPasos(0);
              }}>
              Cancelar
            </Button>
          )}
        </div>

      </form>
    </div>
  )
}
