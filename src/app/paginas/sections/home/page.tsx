import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
// import { Textarea } from "@/components/ui/textarea"
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import ImagesBanner from "./home-banner";
import HomeServicios from "./home-servicios";
import { useAuth } from "@/context/AuthContext";

export default function Home() {
  const { loged } = useAuth();
  const [formData, setFormData] = useState<{ [key: string]: string | string[] | { img: string; txt: string }[] | null }>({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/show_page/home', {
          headers: {
            'Content-Type': 'application/json',
          }
        });

        if (!response.ok) {
          throw new Error('Error al guardar los datos');
        }
        const data = await response.json();
        console.log('Datos guardados con éxito:', response);
        if (Array.isArray(data) && data.length > 0 && data[0]?.contenido) {
          setFormData(JSON.parse(data[0]?.contenido) || {});
        } else {
          setFormData({});
        }
        // setFormData(initialData)
      } catch (error) {
        console.error('Error al guardar los datos:', error);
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
      const response = await fetch('http://127.0.0.1:8000/api/register_page', {
        method: 'POST', // Cambia a 'PUT' o 'PATCH' si estás actualizando datos
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${loged?.token}`
        },
        body: JSON.stringify({
          page: "home",
          content: formData
        })
      });

      if (!response.ok) {
        throw new Error('Error al guardar los datos');
      }

      const data = await response.json();
      console.log('Datos guardados con éxito:', data);
      alert('Datos guardados con éxito');
    } catch (error) {
      console.error('Error al guardar los datos:', error);
      alert('Hubo un error al guardar los datos');
    }
  };

  return (
    <section className="grid grid-cols-2 gap-20 p-4 px-110 ">
      {/* ---------------- BANNER ------------------ */}

      <ImagesBanner formData={formData} setFormData={setFormData} />

      {/* ----------------- SERVICIOS ----------------- */}

      <HomeServicios formData={formData} setFormData={setFormData} handleInputChange={handleInputChange} />

      {/* ----------------- CONTACTO ----------------- */}

      <h2 className='col-span-2 text-32 text-center font-semibold py-10'>Contacto</h2>
      <div className="grid w-full  items-center gap-1.5">
        <Label htmlFor="{formDatpictureContacto">Titulo</Label>
        <Input id='tituloContacto' className='h-30' type="text" value={typeof formData.tituloContacto === 'string' ? formData.tituloContacto : ''} onChange={handleInputChange} />
      </div>
      <div className=" grid w-full  items-center gap-1.5 !text-black">
        <Label htmlFor="pictureContacto">Imagen fondo contacto</Label>
        <Input id="pictureContacto" type="text" className='h-30' value={typeof formData.pictureContacto === 'string' ? formData.pictureContacto : ''} onChange={handleInputChange} />
      </div>


      {/* ------------------------ BOTON GUARDAR ------------------------ */}
      <div className='col-span-2 w-full flex justify-center items-center'>
        <Button className='h-45 bg-blue-500 px-10 py-5 mt-15' variant="default" type="button" onClick={handleGuardar}>
          Guardar
        </Button>
      </div>
    </section>
  )
}

