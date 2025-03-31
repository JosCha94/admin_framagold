
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

export default function Nosotros() {
  // const initialData = {
  //   "tituloBanner": "Nosotros",
  //   "pictureBanner": "https://placehold.co/600x400",
  //   "tituloSomos": "¿Quiénes somos?",
  //   "pictureSomos": "https://placehold.co/600x400",
  //   "tituloHistoria": "Historia",
  //   "pictureHistoria": "https://placehold.co/600x400",
  //   "pictureMV": "https://placehold.co/600x400",
  //   "tituloValores": "Nuestros Valores",
  //   "subtituloValores": "Somos reconocidos por",
  //   "listaHistoria": "1988: Aperturamos la farmacia María Auxiliadora en Chimbote.\n1991: Aperturamos la farmacia Santa María en Chimbote.\n1992:  Aperturamos la botica Sistencial en Chimbote.\n2001: Fusionamos las farmacias para crear la marca Saludfarma, cadena de boticas al norte del país.\n2008: Iniciamos operaciones Droguería y Distribuidora Dicar.\n2013: Inauguramos nuestra sede principal propia en el distrito de Chorrillos, Lima.\n2014: Implementamos tecnología Sap a nuestro sistema.\n2014: Se obtuvo la certificación de BPA otorgada por DIGEMID.\n2015: Nos integramos a la droguería Dicar Logistic.\n2019: Se obtuvo la certificación de BPDT otorgada por DIGEMID.",
  //   "textoSomos": "Somos una empresa nacional que empezó brindando sus servicios en septiembre del 2008 en la ciudad de Lima. A pesar de ello, nuestros dueños, los químicos farmacéuticos Javier Cadillo Murga y Luz Aurora Rojo, ya contaban con una basta experiencia en el rubro farmacéutico.Nos dedicamos a distribuir productos farmacéuticos, dispositivos médicos y productos sanitarios de laboratorios nacionales e internacionales a boticas y farmacias independientes dentro del territorio peruano.La experiencia de compra de nuestros clientes comienza con nuestros representantes venta y teleoperadoras, quienes atenderán sus pedidos de manera profesional y personal. Después de ello, la orden de compra es enviada al almacén, donde nuestro personal realizará el picking y despacho de los productos solicitados de una manera cuidadosa y detallada. En la zona de embalaje nos cercioramos que los productos sean guardado, de manera adecuada en las cajas para evitar daños durante el trayecto del transportista."

  // };
  const [formData, setFormData] = useState<{ [key: string]: string | null }>({});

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
        console.log('Datos guardados con éxito:', data[0].contenido);
        setFormData(JSON.parse(data[0].contenido));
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
        },
        body: JSON.stringify({
          page: "nosotros",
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
    <div className="grid grid-cols-2 gap-4 p-4">
      <h2 className='col-span-2 text-32 text-center font-semibold py-10'>Banner</h2>
      <div className="grid w-full max-w-sm items-center gap-1.5">
        <Label htmlFor="tituloBanner">Titulo Banner</Label>
        <Input id="tituloBanner" type="text" className='h-30' value={formData.tituloBanner || ''} onChange={handleInputChange} />
      </div>
      <div className="grid w-full max-w-sm items-center gap-1.5 !text-black">
        <Label htmlFor="pictureBanner">Imagen Banner</Label>
        <Input id="pictureBanner" type="text" className='h-30' value={formData.pictureBanner || ''} onChange={handleInputChange} />

      </div>
      <h2 className='col-span-2 text-32 text-center font-semibold py-10'>Seccion Quienes Somos</h2>
      <div>
        <div className="grid w-full max-w-sm items-center gap-1.5">
          <Label htmlFor="tituloSomos">Titulo Somos</Label>
          <Input id="tituloSomos" type="text" className='h-30' value={formData.tituloSomos || ''} onChange={handleInputChange} />
        </div>
        <div className="grid w-full max-w-sm items-center gap-1.5 !text-black">
          <Label htmlFor="pictureSomos">Imagen Somos</Label>
          <Input id="pictureSomos" type="text" className='h-30' value={formData.pictureSomos || ''} onChange={handleInputChange} />
        </div>
      </div>
      <div className="grid w-full max-w-sm items-center gap-1.5">
        <Label htmlFor="textoSomos">Texto Somos</Label>
        <Textarea id='textoSomos' placeholder="Type your message here." value={formData.textoSomos || ''} onChange={handleInputChange} />
      </div>
      <h2 className='col-span-2 text-32 text-center font-semibold py-10'>Historia</h2>
      <div className="grid w-full max-w-sm items-center gap-1.5">
        <Label htmlFor="tituloHistoria">Titulo Historia</Label>
        <Input id="tituloHistoria" type="text" className='h-30' value={formData.tituloHistoria || ''} onChange={handleInputChange} />
      </div>
      <div className="grid w-full max-w-sm items-center gap-1.5">
        <Label htmlFor="listaHistoria">Lista Historia</Label>
        <Textarea id='listaHistoria' placeholder="Type your message here." value={formData.listaHistoria || ''} onChange={handleInputChange} />
      </div>
      <div className="grid w-full max-w-sm items-center gap-1.5 !text-black">
        <Label htmlFor="pictureHistoria">Imagen Historia</Label>
        <Input id="pictureHistoria" type="text" className='h-30' value={formData.pictureHistoria || ''} onChange={handleInputChange} />
      </div>
      <h2 className='col-span-2 text-32 text-center font-semibold py-10'>Misión Visión</h2>
      <div className="col-span-2 grid w-full max-w-sm items-center gap-1.5 !text-black">
        <Label htmlFor="pictureMV">Imagen Mision Vision</Label>
        <Input id="pictureMV" type="text" className='h-30' value={formData.pictureMV || ''} onChange={handleInputChange} />
      </div>
      <div className="grid w-full max-w-sm items-center gap-1.5">
        <Label htmlFor="textoMision">Mision</Label>
        <Textarea id='textoMision' placeholder="Type your message here." value={formData.textoMision || ''} onChange={handleInputChange} />
      </div>
      <div className="grid w-full max-w-sm items-center gap-1.5">
        <Label htmlFor="textoVision">Visión</Label>
        <Textarea id='textoVision' placeholder="Type your message here." value={formData.textoVision || ''} onChange={handleInputChange} />
      </div>
      <h2 className='col-span-2 text-32 text-center font-semibold py-10'>Valores</h2>
      <div className="grid w-full max-w-sm items-center gap-1.5">
        <Label htmlFor="tituloValores">Titulo Valores</Label>
        <Input id="tituloValores" type="text" className='h-30' value={formData.tituloValores || ''} onChange={handleInputChange} />
      </div>
      <div className="grid w-full max-w-sm items-center gap-1.5">
        <Label htmlFor="subtituloValores">Subtitulo Valores</Label>
        <Input id="subtituloValores" type="text" className='h-30' value={formData.subtituloValores || ''} onChange={handleInputChange} />
      </div>
      <div className='col-span-2 w-full flex justify-center items-center'>
        <Button className='h-45 bg-blue-500 px-10 py-5 mt-15' variant="default" type="button" onClick={handleGuardar}>
          Guardar
        </Button>
      </div>
    </div>
  )
}

