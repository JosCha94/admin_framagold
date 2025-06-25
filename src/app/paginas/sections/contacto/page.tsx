import { useEffect, useState } from 'react'
import ListaContacto from './sections/contacto-lista'
import { Button } from '@/components/ui/button';
import { Label } from '@radix-ui/react-label';
import { Input } from '@/components/ui/input';
import ContactoRedes from './sections/contacto-redes';
import { getPageData } from '@/lib/apis';
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';
import { useAuth } from "@/context/AuthContext";
import { savePage } from '@/lib/apis';

interface CustomError {
  status?: number;
  message?: string;
  code?: string;
}

export default function Contacto() {
  const [formData, setFormData] = useState<{ [key: string]: string | string[] | { img: string; txt: string }[] | { ico: string; txt: string; link: string; tipo: string }[] | null }>({});
  const [dataOriginal, setDataOriginal] = useState<{ [key: string]: string | string[] | { img: string; txt: string }[] | { ico: string; txt: string; link: string; tipo: string }[] | null }>({});

  const router = useRouter();
  const { setLoged } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getPageData('contacto');
        setFormData(data);
        setDataOriginal(data);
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
        Swal.fire('Error', 'Hubo un error al cargar los datos', 'error');
      }
    };

    fetchData();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;

    // Para otros tipos de inputs, almacenamos el valor
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleGuardar = async () => {
    try {

      const resultado = await savePage({ p_page: "contacto", p_content: formData, p_content_o: dataOriginal });


      if (resultado?.success == true) {
        Swal.fire({
          icon: 'success',
          title: 'Éxito',
          text: resultado?.message,
          timer: 2000,
          showConfirmButton: false,
        });
        setDataOriginal(formData);
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: resultado?.message,
        });
      }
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
      if (err.status === 403) {
        Swal.fire('Error', 'No tiene permisos para realizar esta acción.', 'error');
        return;
      }
      Swal.fire('Error', 'Hubo un error en el servidor', 'error');
    }
  };

  return (
    <section className="grid md:grid-cols-2 grid-cols-1 gap-20 p-4 md:px-110 ">
      {/* ---------------- BANNER ------------------ */}

      <h2 className='md:col-span-2 text-32 text-center font-semibold py-10'>Banner</h2>
      <div className="grid w-full  items-center gap-1.5">
        <Label htmlFor="tituloBanner">Titulo Banner</Label>
        <Input id="tituloBanner" type="text" className='h-30' value={typeof formData.tituloBanner === 'string' ? formData.tituloBanner : ''} onChange={handleInputChange} />
      </div>
      <div className="grid w-full  items-center gap-1.5 !text-black">
        <Label htmlFor="pictureBanner">Imagen Banner</Label>
        <Input id="pictureBanner" type="text" className='h-30' value={typeof formData.pictureBanner === 'string' ? formData.pictureBanner : ''} onChange={handleInputChange} />
      </div>

      {/* ------------------------ SECCION LISTA ------------------------ */}
      <ListaContacto formData={formData} setFormData={setFormData} />


      {/* ------------------------ SECCION REDES ------------------------ */}
      <ContactoRedes formData={formData} setFormData={setFormData} />


      {/* ------------------------ SECCION MAPA ------------------------ */}

      <h2 className='md:col-span-2 text-32 text-center font-semibold py-10'>Mapa</h2>
      <div className="grid w-full  items-center gap-1.5 !text-black">
        <Label htmlFor="pictureMapa">Imagen Mapa</Label>
        <Input id="pictureMapa" type="text" className='h-30' value={typeof formData.pictureMapa === 'string' ? formData.pictureMapa : ''} onChange={handleInputChange} />
      </div>

      {/* ------------------------ BOTON GUARDAR ------------------------ */}

      <div className='md:col-span-2 w-full flex justify-center items-center'>
        <Button className='h-45 mt-15' variant="boton" size="boton" type="button" onClick={handleGuardar}>
          Guardar
        </Button>
      </div>
    </section>
  )
}

