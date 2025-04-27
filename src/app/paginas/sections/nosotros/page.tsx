
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import NosotrosValores from "./nosotros-valores";
import NosotrosHistoria from "./nosotros-historia";
import NosotrosCertificados from "./nosotros-certificados";
import { useAuth } from "@/context/AuthContext";

export default function Nosotros() {
  const { loged } = useAuth();
  const [formData, setFormData] = useState<{ [key: string]: string | string[] | { img: string; txt: string }[] | null }>({});


  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/show_page/nosotros', {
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
          page: "nosotros",
          content: formData
        })
      });

      if (!response.ok) {
        alert('Hubo un error al guardar los datos');
        const errorData = await response.json(); // <-- leer detalle del error
        console.error('Error del servidor:', errorData);
        throw new Error(errorData.message || response.statusText);
      }

      const data = await response.json();
      console.log('Datos guardados con éxito:', data);
      alert('Datos guardados con éxito');
    } catch (error) {
      console.error('Error:', error);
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

      {/* ------------------------ SECCION QUIENES SOMOS ------------------------ */}

      <h2 className='col-span-2 text-32 text-center font-semibold py-10'>Seccion Quienes Somos</h2>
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

      <h2 className='col-span-2 text-32 text-center font-semibold py-10'>Misión Visión</h2>
      <div className="col-span-2 grid w-full  items-center gap-1.5 !text-black">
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
      <div className='col-span-2 w-full flex justify-center items-center'>
        <Button className='h-45 mt-15' variant="boton" size="boton" type="button" onClick={handleGuardar}>
          Guardar
        </Button>
      </div>
    </section>

  )
}

