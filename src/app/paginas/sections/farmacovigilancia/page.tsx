import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@radix-ui/react-label";
import { useEffect, useState } from "react";
import { getPageData } from '@/lib/apis';
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';



export default function Farmacovigilancia() {
  const [formData, setFormData] = useState<{ [key: string]: string | string[] | { img: string; txt: string }[] | null }>({});
  const [dataOriginal, setDataOriginal] = useState<{ [key: string]: string | string[] | { img: string; txt: string }[] | null }>({});

  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getPageData('farmacovigilancia');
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
          page: "farmacovigilancia",
          content: formData,
          content_o: dataOriginal
        })
      });

      if (!response.ok) {
        alert('Hubo un error al guardar los datos');
        const errorData = await response.json(); // <-- leer detalle del error
        console.error('Error del servidor:', errorData);
        throw new Error(errorData.message || response.statusText);
      }

      const data = await response.json();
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

      <h2 className='md:col-span-2 text-32 text-center font-semibold py-10'>Banner</h2>
      <div className="grid w-full  items-center gap-1.5">
        <Label htmlFor="tituloBanner">Titulo Banner</Label>
        <Input id="tituloBanner" type="text" className='h-30' value={typeof formData.tituloBanner === 'string' ? formData.tituloBanner : ''} onChange={handleInputChange} />
      </div>
      <div className="grid w-full  items-center gap-1.5 !text-black">
        <Label htmlFor="pictureBanner">Imagen Banner</Label>
        <Input id="pictureBanner" type="text" className='h-30' value={typeof formData.pictureBanner === 'string' ? formData.pictureBanner : ''} onChange={handleInputChange} />
      </div>
      {/* ------------------------ AFETER BANNER ------------------------ */}

      <h2 className='md:col-span-2 text-32 text-center font-semibold py-10'>Texto despues del banner</h2>
      <div className="grid w-full  items-center gap-1.5">
        <Label htmlFor="tituloFarmacovigilancia">Titulo Farmacobigilancia</Label>
        <Input id="tituloFarmacovigilancia" type="text" className='h-30' value={typeof formData.tituloFarmacovigilancia === 'string' ? formData.tituloFarmacovigilancia : ''} onChange={handleInputChange} />
      </div>
      <div className="grid w-full  items-center gap-1.5">
        <Label htmlFor="textoFarmacovigilancia">Texto Farmacovigilancia</Label>
        <Textarea id='textoFarmacovigilancia' placeholder="Type your message here." value={typeof formData.textoFarmacovigilancia === 'string' ? formData.textoFarmacovigilancia : ''} onChange={handleInputChange} />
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

