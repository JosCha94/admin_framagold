import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
// import { Textarea } from "@/components/ui/textarea"
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import ImagesBanner from "./home-banner";
import HomeServicios from "./home-servicios";
import { getPageData } from '@/lib/apis';
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';


export default function Home() {
  const [formData, setFormData] = useState<{ [key: string]: string | string[] | { img: string; txt: string }[] | null }>({});
  const [dataOriginal, setDataOriginal] = useState<{ [key: string]: string | string[] | { img: string; txt: string }[] | null }>({});

  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getPageData('home');
        setFormData(data);
        setDataOriginal(data);
      } catch (error) {
        console.error('Error al cargar la página:', error);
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
      const response = await fetch('http://localhost:8000/api/pages/register', {
        method: 'POST', // Cambia a 'PUT' o 'PATCH' si estás actualizando datos
        credentials: "include",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          page: "home",
          content: formData,
          content_o: dataOriginal
        })
      });

      if (!response.ok) {
        const errorData = await response.json(); // <-- leer detalle del error
        throw new Error(errorData.message || response.statusText);
      }

      const data = await response.json();
      console.log('Datos guardados con éxito:', data);
      Swal.fire({
        icon: 'success',
        title: 'Éxito',
        text: data.message,
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error('Error:', error);
      if (
        typeof error === 'object' &&
        error !== null &&
        'message' in error &&
        typeof (error as { message?: string }).message === 'string' &&
        (error as { message?: string }).message?.includes('No autenticado')
      ) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Inicie session para continuar',
          timer: 2000,
          showConfirmButton: false,
        });
        router.push('/');
      } else {
        Swal.fire('Error', 'Hubo un error al guardar los datos', 'error');
      }
    }
  };

  return (
    <section className="grid md:grid-cols-2 grid-cols-1 gap-20 p-4 md:px-110 ">
      {/* ---------------- BANNER ------------------ */}

      <ImagesBanner formData={formData} setFormData={setFormData} />

      {/* ----------------- SERVICIOS ----------------- */}

      <HomeServicios formData={formData} setFormData={setFormData} handleInputChange={handleInputChange} />

      {/* ----------------- CONTACTO ----------------- */}

      <h2 className='md:col-span-2 text-32 text-center font-semibold py-10'>Contacto</h2>
      <div className="grid w-full  items-center gap-1.5">
        <Label htmlFor="{formDatpictureContacto">Titulo</Label>
        <Input id='tituloContacto' className='h-30' type="text" value={typeof formData.tituloContacto === 'string' ? formData.tituloContacto : ''} onChange={handleInputChange} />
      </div>
      <div className=" grid w-full  items-center gap-1.5 !text-black">
        <Label htmlFor="pictureContacto">Imagen fondo contacto</Label>
        <Input id="pictureContacto" type="text" className='h-30' value={typeof formData.pictureContacto === 'string' ? formData.pictureContacto : ''} onChange={handleInputChange} />
      </div>


      {/* ------------------------ BOTON GUARDAR ------------------------ */}
      <div className='nd:col-span-2 w-full flex justify-center items-center'>
        <Button className='h-45 mt-15' variant="boton" size="boton" type="button" onClick={handleGuardar}>
          Guardar
        </Button>
      </div>
    </section>
  )
}

