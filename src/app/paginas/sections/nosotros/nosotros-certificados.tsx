import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";

interface CertificadosSectionProps {
  formData: { [key: string]: string | string[] | { img: string; txt: string }[] | null };
  setFormData: React.Dispatch<React.SetStateAction<{ [key: string]: string | string[] | { img: string; txt: string }[] | null }>>;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export default function NosotrosCertificados({
  formData,
  setFormData,
  handleInputChange,
}: CertificadosSectionProps) {

  const [inputValueHis, setInputValueHis] = useState("");
  const [editIndex, setEditIndex] = useState<number | null>(null);


  const handleAgregar = () => {
    if (!inputValueHis.trim()) {
      alert("El campo no puede estar vacío.");
      return;
    }

    setFormData((prev) => {
      const imgCertificado: string[] = Array.isArray(prev.imgCertificado) ? [...(prev.imgCertificado as string[])] : [];

      if (editIndex !== null) {
        // Actualiza el valor en el índice en edición
        imgCertificado[editIndex] = inputValueHis;
      } else {
        // Agrega el valor al final si no hay un índice en edición
        imgCertificado.push(inputValueHis);
      }

      return {
        ...prev,
        imgCertificado,
      };
    });

    // Limpia el input y el índice en edición
    setInputValueHis("");
    setEditIndex(null);
  };

  const handleEliminar = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      imgCertificado: Array.isArray(prev.imgCertificado) ? (prev.imgCertificado as string[]).filter((_, i) => i !== index) : [],
    }));
  };

  const handleEditar = (index: number) => {
    if (!formData.imgCertificado) return;

    // Establece el valor actual en el input para editarlo
    const selectedValue = formData.imgCertificado[index];
    setInputValueHis(typeof selectedValue === "string" ? selectedValue : "");

    // Guarda el índice del elemento que se está editando
    setEditIndex(index);
  };
  return (
    <>
      <h2 className='md:col-span-2 text-32 text-center font-semibold py-10'>Certificados</h2>
      <div className="grid w-full  items-center gap-1.5">
        <Label htmlFor="tituloCertificado">Titulo Certificados</Label>
        <Input id="tituloCertificado" type="text" className='h-30' value={typeof formData.tituloCertificado === 'string' ? formData.tituloCertificado : ''} onChange={handleInputChange} />
      </div>
      <div className="grid w-full  items-center gap-1.5">
        <Label htmlFor="textoCertificado">Texto Certificados</Label>
        <Textarea id='textoCertificado' placeholder="Type your message here." value={typeof formData.textoCertificado === 'string' ? formData.textoCertificado : ''} onChange={handleInputChange} />
      </div>
      <div className="grid w-full  items-center gap-1.5">
        <Label htmlFor="imgCertificado">Certificado</Label>
        <Input id='imgCertificado' type="text" className="h-30" value={inputValueHis} onChange={(e) => setInputValueHis(e.target.value)} />
        <Button variant={'azul'} onClick={() => { handleAgregar() }}>{editIndex == null ? 'Agregar' : 'Actualizar'} Certificado</Button>
      </div>
      <div>
        <h3 className="text-lg font-semibold">Lista Certificados:</h3>
        <ul className="list-disc pl-5">
          {Array.isArray(formData.imgCertificado) && typeof formData.imgCertificado[0] === "string" ? (
            (formData.imgCertificado as string[]).map((valor: string, index: number) => (
              <li key={index} className="flex items-center gap-2">
                <span>{valor}</span>
                <Button
                  variant={'rojo'}
                  onClick={() => handleEliminar(index)}
                >
                  Eliminar
                </Button>
                <Button
                  variant={'azul'}
                  onClick={() => handleEditar(index)}
                >
                  Editar
                </Button>
              </li>
            ))
          ) : null}
        </ul>
      </div>
    </>

  )
}