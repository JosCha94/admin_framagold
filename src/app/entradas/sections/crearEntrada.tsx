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
import { obtenerPresentaciones, obtenerProductos } from '@/lib/apis';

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


export default function CrearEntrada({ setActiva, setReload }: Props) {

  const router = useRouter();

  const [proveedor, setProveedor] = useState<number>(0);
  const [precio, setPrecio] = useState<number>(0);
  const [urlDoc, setUrlDoc] = useState<string>('');
  const [lotes, setLotes] = useState<typeof loteTemp[]>([]);
  const [editar, setEditar] = useState<number | null>(null);
  const [productos, setProductos] = useState<{ id: number; nombre: string }[]>([])
  const [presentaciones, setPresentaciones] = useState<{ id: number; nombre: string; estado: number }[]>([]);

  const [loteTemp, setLoteTemp] = useState({
    producto: 0,
    presentacion: 0,
    marca: 0,
    cantidad: 0,
    precio_unitario: 0,
    lote: '',
    vencimiento: '',
    descripcion: ''
  });

  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        // Ejecutar ambas funciones que hacen fetch
        const [resultadoProductos, resultadoPresentaciones] = await Promise.all([
          obtenerProductos(),
          obtenerPresentaciones(),
        ]);

        // Validar errores en productos
        if (resultadoProductos.error) {
          if (resultadoProductos.status === 401) {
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
            Swal.fire('Error', 'Hubo un error al listar los Productos', 'error');
          }
          return;
        }

        // Validar errores en presentaciones
        if (resultadoPresentaciones.error) {
          if (resultadoPresentaciones.status === 401) {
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
            Swal.fire('Error', 'Hubo un error al listar las presentaciones', 'error');
          }
          return;
        }

        // Filtrar productos únicos por ID
        const productosUnicos: Producto[] = resultadoProductos.filter(
          (producto: Producto, index: number, self: Producto[]) =>
            index === self.findIndex((p) => p.id === producto.id)
        );


        setProductos(productosUnicos);
        setPresentaciones(resultadoPresentaciones);
      } catch (error) {
        console.error("Error:", error);
      }
    };

    obtenerDatos();
  }, []);


  const agregarLote = () => {
    if (!loteTemp.producto || !loteTemp.presentacion || !loteTemp.marca || !loteTemp.cantidad || !loteTemp.precio_unitario || !loteTemp.lote || !loteTemp.vencimiento || !loteTemp.descripcion) {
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
      descripcion: ''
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
          throw new Error(data.message || response.statusText);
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
        descripcion: ''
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
            <SelectContent>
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
          <Label htmlFor="presentacion">Presentación</Label>
          <Select
            value={loteTemp.presentacion.toString()}
            onValueChange={(value) => setLoteTemp(prev => ({ ...prev, presentacion: Number(value) }))}>
            <SelectTrigger id="presentacion" className="w-full h-30">
              <SelectValue placeholder="Selecciona una presentación" />
            </SelectTrigger>
            <SelectContent>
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
          <Label htmlFor="marca">Marca</Label>
          <Select
            value={loteTemp.marca.toString()}
            onValueChange={(value) => setLoteTemp(prev => ({ ...prev, marca: Number(value) }))}>
            <SelectTrigger id="marca" className="w-full h-30">
              <SelectValue placeholder="Selecciona una marca" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup className="bg-white">
                <SelectLabel>Marcas</SelectLabel>
                <SelectItem value="1">Marca 1</SelectItem>
                <SelectItem value="2">Marca 2</SelectItem>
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
            variant="boton"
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
            variant="boton"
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
            variant="boton4"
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
                descripcion: ''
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
      <table className="mt-4 min-w-full border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-2 py-1 text-16">Producto</th>
            <th className="border px-2 py-1 text-16">Presentación</th>
            <th className="border px-2 py-1 text-16">Marca</th>
            <th className="border px-2 py-1 text-16">Cantidad</th>
            <th className="border px-2 py-1 text-16">Precio</th>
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
              <td className="border px-2 py-1 text-16">{lote.presentacion}</td>
              <td className="border px-2 py-1 text-16">{lote.marca}</td>
              <td className="border px-2 py-1 text-16">{lote.cantidad}</td>
              <td className="border px-2 py-1 text-16">{lote.precio_unitario}</td>
              <td className="border px-2 py-1 text-16">{lote.cantidad * lote.precio_unitario}</td>
              <td className="border px-2 py-1 text-16">{lote.lote}</td>
              <td className="border px-2 py-1 text-16">{lote.vencimiento}</td>
              <td className="border px-2 py-1 text-16">{lote.descripcion}</td>
              <td className="border px-2 py-1 [&_*]:text-16 place-items-center place-content-center">

                <div className="w-fit mx-auto flex items-center">
                  <Button
                    variant="outline"
                    className="text-yellow-600 mx-10 hover:border hover:border-yellow-600 hover:border-solid"
                    onClick={() => {
                      editarLote(index)
                      setEditar(index)
                    }
                    }
                  >
                    Editar
                  </Button>
                  <Button
                    variant="outline"
                    className="text-red-600 mx-10 hover:border hover:border-red-600 hover:border-solid"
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
      <Button
        variant="boton"
        size="boton"
        className="w-full mt-20"
        type="submit"
        onClick={() => handleGuardar()}
      >
        Registrar entrada
      </Button>
      <Button
        variant="boton"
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

