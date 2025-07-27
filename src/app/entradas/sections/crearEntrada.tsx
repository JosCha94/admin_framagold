import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from "react";
import { obtenerPresentaciones, obtenerProductos, obtenerMarcas, obtenerPresentacionesComerciales, obtenerFormasFarmaceuticas, obtenerUnidadesMedida } from '@/lib/apis';

interface Props {
  setActiva: React.Dispatch<React.SetStateAction<boolean>>;
  setReload?: React.Dispatch<React.SetStateAction<number>>;
}

interface Producto {
  categoria: number;
  descripcion: string;
  estado: number;
  id: number;
  nombre: string;
}
interface CustomError {
  status?: number;
  message?: string;
}

export default function CrearEntrada({ setActiva, setReload }: Props) {

  const router = useRouter();

  const [proveedor, setProveedor] = useState<number>(0);
  const [precio, setPrecio] = useState<number>(0);
  const [urlDoc, setUrlDoc] = useState<string>('');
  const [lotes, setLotes] = useState<typeof loteTemp[]>([]);
  const [editar, setEditar] = useState<number | null>(null);
  const [productos, setProductos] = useState<{ id: number; nombre: string }[]>([])
  const [presentaciones, setPresentaciones] = useState<{ id: number; nombre: string; estado: number }[]>([]);
  const [presentacionesComerciales, setPresentacionesComerciales] = useState<{ id: number; nombre: string; estado: number }[]>([]);
  const [formasFarmaceuticas, setFormasFarmaceuticas] = useState<{ id: number; nombre: string; estado: number }[]>([]);
  const [unidadesMedida, setUnidadesMedida] = useState<{ id: number; nombre: string; abreviacion: string; estado: number }[]>([]);
  const [marcas, setMarcas] = useState<{ id: number; nombre: string; estado: number }[]>([]);

  const [loteTemp, setLoteTemp] = useState({
    producto: 0,
    presentacion: 0,
    marca: 0,
    cantidad: 0,
    precio_unitario: 0,
    lote: '',
    vencimiento: '',
    descripcion: '',
    presentacion_comercial: 0,
    cantidad_presentacion: 0,
    forma_farmaceutica: 0,
    unidad_medida: 0,
    concentracion: 0,
  });

  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const [productos, presentaciones, marcas, presentaciones_comercial, formas_farmaceuticas, unidades_medida] = await Promise.all([
          obtenerProductos(),
          obtenerPresentaciones(),
          obtenerMarcas(),
          obtenerPresentacionesComerciales(),
          obtenerFormasFarmaceuticas(),
          obtenerUnidadesMedida(),
        ]);

        // Filtrar productos únicos por ID
        const productosUnicos: Producto[] = productos.filter(
          (producto: Producto, index: number, self: Producto[]) =>
            index === self.findIndex((p) => p.id === producto.id)
        );

        setProductos(productosUnicos);
        setPresentaciones(presentaciones);
        setMarcas(marcas);
        setPresentacionesComerciales(presentaciones_comercial);
        setFormasFarmaceuticas(formas_farmaceuticas);
        setUnidadesMedida(unidades_medida);
        console.log(unidadesMedida);

      } catch (error) {
        console.error('Error:', error);
        const err = error as CustomError;

        if (err.status === 401) {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Sesión expirada. Inicie sesión para continuar.',
            confirmButtonText: 'Aceptar'
          }).then((result) => {
            if (result.isConfirmed) {
              router.push('/');
            }
          });
        } else {
          Swal.fire('Error', 'Ocurrió un error inesperado.', 'error');
        }
      }
    };

    obtenerDatos();
  }, []);


  const agregarLote = () => {
    if (!loteTemp.producto || !loteTemp.presentacion || !loteTemp.marca || !loteTemp.cantidad || !loteTemp.precio_unitario || !loteTemp.lote || !loteTemp.vencimiento || !loteTemp.descripcion || !loteTemp.presentacion_comercial || !loteTemp.cantidad_presentacion || !loteTemp.forma_farmaceutica || !loteTemp.unidad_medida || !loteTemp.concentracion) {
      Swal.fire("Error", "Completa todos los campos del lote", "error");
      return;
    }

    setLotes(prev => [...prev, loteTemp]);
    setLoteTemp({
      producto: 0,
      presentacion: 0,
      marca: 0,
      cantidad: 0,
      precio_unitario: 0,
      lote: '',
      vencimiento: '',
      descripcion: '',
      presentacion_comercial: 0,
      cantidad_presentacion: 0,
      forma_farmaceutica: 0,
      unidad_medida: 0,
      concentracion: 0,
    });
  };

  // Calcular el precio total cada vez que se agregue un lote
  useEffect(() => {
    setPrecio(lotes.reduce(
      (acc, lote) => acc + (lote.precio_unitario * lote.cantidad),
      0
    ));
  }, [lotes]);

  const handleGuardar = async () => {
    if (proveedor > 0 && urlDoc != '' && lotes.length != 0) {
      try {

        const response = await fetch('http://localhost:8000/api/lotes/registerEntrada', {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            proveedor: proveedor,
            precio: precio,
            url_doc: urlDoc,
            lotes: lotes
          }),
        });

        const data = await response.json();
        if (!response.ok) {
          // throw new Error(data.message || response.statusText);
          throw {
            status: response.status,
            message: data?.mensaje || response.statusText,
            code: data?.code || undefined,
          }
        }


        switch (data.status) {
          case 1:
            setReload?.((prev) => prev + 1);
            Swal.fire({
              title: 'Éxito',
              text: data.message,
              icon: 'success',
              timer: 2000,
              showConfirmButton: false,
            });
            setTimeout(() => {
              setActiva(false);
            }, 5000);
            break;
          default:
            Swal.fire('Error', data.message, 'error');
            break;
        }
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
    }
    else {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Completa todos los campos',
        timer: 2000,
        showConfirmButton: false,
      });
    };

  }

  // ----------EDITAR ELIMINAR----------------

  const editarLote = (index: number) => {
    setLoteTemp(lotes[index]);
  };

  const eliminarLote = (index: number) => {
    setLotes(prev => prev.filter((_, i) => i !== index));
  };

  const actualizarLote = () => {
    if (editar !== null) {
      setLotes(prev =>
        prev.map((lote, idx) => (idx === editar ? loteTemp : lote))
      );
      setLoteTemp({
        producto: 0,
        presentacion: 0,
        marca: 0,
        cantidad: 0,
        precio_unitario: 0,
        lote: '',
        vencimiento: '',
        descripcion: '',
        presentacion_comercial: 0,
        cantidad_presentacion: 0,
        forma_farmaceutica: 0,
        unidad_medida: 0,
        concentracion: 0,
      });
      setEditar(null);
    }
  };

  return (

    <>
      <h2 className="text-center">Nueva entrada</h2>
      <div className="grid md:grid-cols-2 grid-cols-1 gap-8 my-4">
        <div>
          <Label className="mb-2 block" htmlFor="select-proveedor">Proveedores</Label>
          <Select onValueChange={(value) => setProveedor(parseInt(value))}>
            <SelectTrigger className="w-full h-30" id="select-proveedor" >
              <SelectValue placeholder="Selecciona un proveedores" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup className="bg-white">
                <SelectLabel>Proveedores</SelectLabel>
                <SelectItem value="1">Apple</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="doc">Documento</Label>
          <Input
            id="doc"
            className="h-30"
            type="text"
            value={urlDoc}
            onChange={(e) => setUrlDoc(e.target.value)}
          />
        </div>
      </div>
      <p className="mt-8 items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50 mb-2 block">Lote</p>
      <div className="grid md:grid-cols-4 grid-cols-1 gap-8 mb-8 border border-solid border-gray p-4">
        <div>
          <Label htmlFor="producto">Producto</Label>
          <Select
            value={loteTemp.producto.toString()}
            onValueChange={(value) => setLoteTemp(prev => ({ ...prev, producto: Number(value) }))}>
            <SelectTrigger id="producto" className="w-full h-30">
              <SelectValue placeholder="Selecciona un producto" />
            </SelectTrigger>
            <SelectContent className="max-h-160 overflow-y-auto">
              <SelectGroup className="bg-white">
                <SelectLabel>Productos</SelectLabel>
                {productos.map((producto, index) => (
                  <SelectItem key={index} value={producto.id.toString()}>
                    {producto.nombre}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="cantidad">Cantidad</Label>
          <Input
            id="cantidad"
            className="h-30"
            type="number"
            value={loteTemp.cantidad}
            onChange={(e) => setLoteTemp(prev => ({ ...prev, cantidad: Number(e.target.value) }))}
          />
        </div>
        <div>
          <Label htmlFor="marca">Marca</Label>
          <Select
            value={loteTemp.marca.toString()}
            onValueChange={(value) => setLoteTemp(prev => ({ ...prev, marca: Number(value) }))}>
            <SelectTrigger id="marca" className="w-full h-30">
              <SelectValue placeholder="Selecciona una marca" />
            </SelectTrigger>
            <SelectContent className="max-h-160 overflow-y-auto">
              <SelectGroup className="bg-white">
                <SelectLabel>Marcas</SelectLabel>
                {marcas.map((present, index) => (
                  <SelectItem key={index} value={present.id.toString()}>
                    {present.nombre}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="presentacion">Presentación</Label>
          <Select
            value={loteTemp.presentacion.toString()}
            onValueChange={(value) => setLoteTemp(prev => ({ ...prev, presentacion: Number(value) }))}>
            <SelectTrigger id="presentacion" className="w-full h-30">
              <SelectValue placeholder="Selecciona una presentación" />
            </SelectTrigger>
            <SelectContent className="max-h-160 overflow-y-auto">
              <SelectGroup className="bg-white">
                <SelectLabel>Presentaciones</SelectLabel>
                {presentaciones.map((present, index) => (
                  <SelectItem key={index} value={present.id.toString()}>
                    {present.nombre}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="cantidad_presentacion">Cantidad por presentación</Label>
          <Input
            id="cantidad_presentacion"
            className="h-30"
            type="number"
            value={loteTemp.cantidad_presentacion}
            onChange={(e) => setLoteTemp(prev => ({ ...prev, cantidad_presentacion: Number(e.target.value) }))}
          />
        </div>
        <div>
          <Label htmlFor="presentacion_comercial">Presentación comercial</Label>
          <Select
            value={loteTemp.presentacion_comercial.toString()}
            onValueChange={(value) => setLoteTemp(prev => ({ ...prev, presentacion_comercial: Number(value) }))}>
            <SelectTrigger id="presentacion_comercial" className="w-full h-30">
              <SelectValue placeholder="Selecciona una presentación comercial" />
            </SelectTrigger>
            <SelectContent className="max-h-160 overflow-y-auto">
              <SelectGroup className="bg-white">
                <SelectLabel>Presentaciones</SelectLabel>
                {presentacionesComerciales.map((present, index) => (
                  <SelectItem key={index} value={present.id.toString()}>
                    {present.nombre}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="forma_farmaceutica">Forma farmacéutica</Label>
          <Select
            value={loteTemp.forma_farmaceutica.toString()}
            onValueChange={(value) => setLoteTemp(prev => ({ ...prev, forma_farmaceutica: Number(value) }))}>
            <SelectTrigger id="forma_farmaceutica" className="w-full h-30">
              <SelectValue placeholder="Selecciona una forma farmacéutica" />
            </SelectTrigger>
            <SelectContent className="max-h-160 overflow-y-auto">
              <SelectGroup className="bg-white">
                <SelectLabel>Formas farmacéuticas</SelectLabel>
                {formasFarmaceuticas.map((present, index) => (
                  <SelectItem key={index} value={present.id.toString()}>
                    {present.nombre}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="concentracion">Concentración</Label>
          <Input
            id="concentracion"
            className="h-30"
            type="number"
            value={loteTemp.concentracion}
            onChange={(e) => setLoteTemp(prev => ({ ...prev, concentracion: Number(e.target.value) }))}
          />
        </div>
        <div>
          <Label htmlFor="unidad_medida">Unidad de medida</Label>
          <Select
            value={loteTemp.unidad_medida.toString()}
            onValueChange={(value) => setLoteTemp(prev => ({ ...prev, unidad_medida: Number(value) }))}>
            <SelectTrigger id="unidad_medida" className="w-full h-30">
              <SelectValue placeholder="Selecciona una unidad de medida" />
            </SelectTrigger>
            <SelectContent className="max-h-160 overflow-y-auto">
              <SelectGroup className="bg-white">
                <SelectLabel>Unidades de medida</SelectLabel>
                {unidadesMedida.map((present, index) => (
                  <SelectItem key={index} value={present.id.toString()}>
                    {present.abreviacion}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="precio_unitario">Precio unitario</Label>
          <Input
            id="precio_unitario"
            className="h-30"
            type="number"
            step="0.01"
            value={loteTemp.precio_unitario}
            onChange={(e) => setLoteTemp(prev => ({ ...prev, precio_unitario: Number(e.target.value) }))}
          />
        </div>
        <div>
          <Label htmlFor="lote">Lote</Label>
          <Input
            id="lote"
            className="h-30"
            type="text"
            value={loteTemp.lote}
            onChange={(e) => setLoteTemp(prev => ({ ...prev, lote: e.target.value }))}
          />
        </div>
        <div>
          <Label htmlFor="vencimiento">Vencimiento</Label>
          <Input
            id="vencimiento"
            className="h-30"
            type="date"
            value={loteTemp.vencimiento}
            onChange={(e) => setLoteTemp(prev => ({ ...prev, vencimiento: e.target.value }))}
          />
        </div>
        <div>
          <Label htmlFor="descripcion">Descripción</Label>
          <Input
            id="descripcion"
            className="h-30"
            type="text"
            value={loteTemp.descripcion}
            onChange={(e) => setLoteTemp(prev => ({ ...prev, descripcion: e.target.value }))}
          />
        </div>
      </div>
      <div className=" flex gap-15">
        {editar == null && (
          <Button
            variant="blue"
            size="boton"
            className="mt-20"
            type="submit"
            onClick={() => {
              agregarLote();
            }}
          >
            Agregar lote
          </Button>
        )}
        {editar != null && (
          <Button
            variant="blue"
            size="boton"
            className="mt-20"
            type="submit"
            onClick={actualizarLote}
          >
            Actializar lote
          </Button>
        )}
        {editar != null && (
          <Button
            variant="red"
            size="boton"
            className="mt-20"
            type="submit"
            onClick={() => {
              setEditar(null);
              setLoteTemp({
                producto: 0,
                presentacion: 0,
                marca: 0,
                cantidad: 0,
                precio_unitario: 0,
                lote: '',
                vencimiento: '',
                descripcion: '',
                presentacion_comercial: 0,
                cantidad_presentacion: 0,
                forma_farmaceutica: 0,
                unidad_medida: 0,
                concentracion: 0,
              });
            }}
          >
            cancelar edición
          </Button>
        )}
      </div >
      <h2 className="text-center mt-8">Entrada</h2>
      <p>Proveedor:{proveedor}</p>
      <p>Documento: {urlDoc}</p>
      {/* Puedes mostrar los lotes agregados aquí si deseas */}
      <div className="md:w-auto w-350 overflow-x-auto">
        <table className="mt-4 min-w-full border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-2 py-1 text-16">Producto</th>
              <th className="border px-2 py-1 text-16">Cantidad</th>
              <th className="border px-2 py-1 text-16">Marca</th>
              <th className="border px-2 py-1 text-16">Presentación</th>
              <th className="border px-2 py-1 text-16">Cant. presentación</th>
              <th className="border px-2 py-1 text-16">P. comercial</th>
              <th className="border px-2 py-1 text-16">Forma farmacéutica</th>
              <th className="border px-2 py-1 text-16">Concentración</th>
              <th className="border px-2 py-1 text-16">Unidad de medida</th>
              <th className="border px-2 py-1 text-16">Precio unitario</th>
              <th className="border px-2 py-1 text-16">Subtotal</th>
              <th className="border px-2 py-1 text-16">Lote</th>
              <th className="border px-2 py-1 text-16">Vencimiento</th>
              <th className="border px-2 py-1 text-16">Descripción</th>
              <th className="border px-2 py-1 text-16">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {lotes.map((lote, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="border px-2 py-1 text-16">{lote.producto}</td>
                <td className="border px-2 py-1 text-16">{lote.cantidad}</td>
                <td className="border px-2 py-1 text-16">{lote.marca}</td>
                <td className="border px-2 py-1 text-16">{lote.presentacion}</td>
                <td className="border px-2 py-1 text-16">{lote.cantidad_presentacion}</td>
                <td className="border px-2 py-1 text-16">{lote.presentacion_comercial}</td>
                <td className="border px-2 py-1 text-16">{lote.forma_farmaceutica}</td>
                <td className="border px-2 py-1 text-16">{lote.concentracion}</td>
                <td className="border px-2 py-1 text-16">{lote.unidad_medida}</td>
                <td className="border px-2 py-1 text-16">{lote.precio_unitario}</td>
                <td className="border px-2 py-1 text-16">{lote.cantidad * lote.precio_unitario}</td>
                <td className="border px-2 py-1 text-16">{lote.lote}</td>
                <td className="border px-2 py-1 text-16">{lote.vencimiento}</td>
                <td className="border px-2 py-1 text-16">{lote.descripcion}</td>
                <td className="border px-2 py-1 [&_*]:text-16 place-items-center place-content-center">

                  <div className="w-fit mx-auto flex items-center">
                    <Button
                      variant="amarillo"
                      size="lg"
                      onClick={() => {
                        editarLote(index)
                        setEditar(index)
                      }
                      }
                    >
                      Editar
                    </Button>
                    <Button
                      variant="rojo"
                      size="lg"
                      onClick={() => eliminarLote(index)}
                    >
                      Eliminar
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table >
        <p>Total: {precio}</p>
      </div>
      <Button
        variant="blue"
        size="boton"
        className="w-full mt-20"
        type="submit"
        onClick={() => handleGuardar()}
      >
        Registrar entrada
      </Button>
      <Button
        variant="blue"
        size="boton"
        className="mt-20"
        type="submit"
        onClick={() => setActiva(false)}
      >
        Listar entradas
      </Button>
    </>
  );
}

