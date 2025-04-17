import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@radix-ui/react-label";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function Farmacovigilancia() {
  const { loged } = useAuth();
  const [formData, setFormData] = useState<{ [key: string]: string | string[] | { img: string; txt: string }[] | null }>({});


  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/show_page/farmacovigilancia', {
          headers: {
            'Content-Type': 'application/json',
          }
        });

        if (!response.ok) {
          throw new Error('Error al guardar los datos');
        }
        const data = await response.json();
        // console.log('Datos guardados con éxito:', data[0].contenido);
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
          page: "farmacovigilancia",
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

      <h2 className='col-span-2 text-32 text-center font-semibold py-10'>Banner</h2>
      <div className="grid w-full  items-center gap-1.5">
        <Label htmlFor="tituloBanner">Titulo Banner</Label>
        <Input id="tituloBanner" type="text" className='h-30' value={typeof formData.tituloBanner === 'string' ? formData.tituloBanner : ''} onChange={handleInputChange} />
      </div>
      <div className="grid w-full  items-center gap-1.5 !text-black">
        <Label htmlFor="pictureBanner">Imagen Banner</Label>
        <Input id="pictureBanner" type="text" className='h-30' value={typeof formData.pictureBanner === 'string' ? formData.pictureBanner : ''} onChange={handleInputChange} />
      </div>
      {/* ------------------------ AFETER BANNER ------------------------ */}

      <h2 className='col-span-2 text-32 text-center font-semibold py-10'>Texto despues del banner</h2>
      <div className="grid w-full  items-center gap-1.5">
        <Label htmlFor="tituloFarmacovigilancia">Titulo Farmacobigilancia</Label>
        <Input id="tituloFarmacovigilancia" type="text" className='h-30' value={typeof formData.tituloFarmacovigilancia === 'string' ? formData.tituloFarmacovigilancia : ''} onChange={handleInputChange} />
      </div>
      <div className="grid w-full  items-center gap-1.5">
        <Label htmlFor="textoFarmacovigilancia">Texto Farmacovigilancia</Label>
        <Textarea id='textoFarmacovigilancia' placeholder="Type your message here." value={typeof formData.textoFarmacovigilancia === 'string' ? formData.textoFarmacovigilancia : ''} onChange={handleInputChange} />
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

