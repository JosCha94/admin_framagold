
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import NosotrosValores from "./nosotros-valores";
import NosotrosHistoria from "./nosotros-historia";
import NosotrosCertificados from "./nosotros-certificados";
import { getPageData } from "@/lib/apis";
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';


export default function Nosotros() {
  const [dataOriginal, setDataOriginal] = useState<{ [key: string]: string | string[] | { img: string; txt: string }[] | null }>({});
  const [formData, setFormData] = useState<{ [key: string]: string | string[] | { img: string; txt: string }[] | null }>({});

  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getPageData('nosotros');
        setFormData(data);
        setDataOriginal(data);
      } catch (error) {
        console.error('Error al cargar la página:', error);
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
      const response = await fetch('http://localhost:8000/api/pages/register', {
        method: 'POST', // Cambia a 'PUT' o 'PATCH' si estás actualizando datos
        credentials: "include",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          page: "nosotros",
          content: formData,
          content_o: dataOriginal
        })
      });

      if (!response.ok) {
        const errorData = await response.json(); // <-- leer detalle del error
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

      {/* ------------------------ SECCION QUIENES SOMOS ------------------------ */}

      <h2 className='md:col-span-2 text-32 text-center font-semibold py-10'>Seccion Quienes Somos</h2>
      <div>
        <div className="grid w-full  items-center gap-1.5">
          <Label htmlFor="tituloSomos">Titulo Somos</Label>
          <Input id="tituloSomos" type="text" className='h-30' value={typeof formData.tituloSomos === 'string' ? formData.tituloSomos : ''} onChange={handleInputChange} />
        </div>
        <div className="grid w-full  items-center gap-1.5 !text-black">
          <Label htmlFor="pictureSomos">Imagen Somos</Label>
          <Input id="pictureSomos" type="text" className='h-30' value={typeof formData.pictureSomos === 'string' ? formData.pictureSomos : ''} onChange={handleInputChange} />
        </div>
      </div>
      <div className="grid w-full  items-center gap-1.5">
        <Label htmlFor="textoSomos">Texto Somos</Label>
        <Textarea id='textoSomos' placeholder="Type your message here." value={typeof formData.textoSomos === 'string' ? formData.textoSomos : ''} onChange={handleInputChange} />
      </div>

      {/* ------------------------ SECCION HISTORIA ------------------------ */}

      <NosotrosHistoria formData={formData} setFormData={setFormData} handleInputChange={handleInputChange} />

      {/* ------------------------ SECCION MISION VISION ------------------------ */}

      <h2 className='md:col-span-2 text-32 text-center font-semibold py-10'>Misión Visión</h2>
      <div className="md;col-span-2 grid w-full  items-center gap-1.5 !text-black">
        <Label htmlFor="pictureMV">Imagen Mision Vision</Label>
        <Input id="pictureMV" type="text" className='h-30' value={typeof formData.pictureMV === 'string' ? formData.pictureMV : ''} onChange={handleInputChange} />
      </div>
      <div className="grid w-full  items-center gap-1.5">
        <Label htmlFor="textoMision">Mision</Label>
        <Textarea id='textoMision' placeholder="Type your message here." value={typeof formData.textoMision === 'string' ? formData.textoMision : ''} onChange={handleInputChange} />
      </div>
      <div className="grid w-full  items-center gap-1.5">
        <Label htmlFor="textoVision">Visión</Label>
        <Textarea id='textoVision' placeholder="Type your message here." value={typeof formData.textoVision === 'string' ? formData.textoVision : ''} onChange={handleInputChange} />
      </div>

      {/* ------------------------ SECCION VALORES ------------------------ */}
      <NosotrosValores formData={formData} setFormData={setFormData} handleInputChange={handleInputChange} />

      {/* ------------------------ SECCION CERTIFICADOS ------------------------ */}

      <NosotrosCertificados formData={formData} setFormData={setFormData} handleInputChange={handleInputChange} />

      {/* ------------------------ BOTON GUARDAR ------------------------ */}
      <div className='md:col-span-2 w-full flex justify-center items-center'>
        <Button className='h-45 mt-15' variant="boton" size="boton" type="button" onClick={handleGuardar}>
          Guardar
        </Button>
      </div>
    </section>

  )
}

