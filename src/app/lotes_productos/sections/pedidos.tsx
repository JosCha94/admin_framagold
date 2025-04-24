// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { useState } from "react";
// import { borrarDePedido, handleCantidadChange } from "@/lib/utils";
// import { useAuth } from "@/context/AuthContext";


// interface Lote {
//   id: number;
//   descripcion: string;
//   stock: number;
//   vencimiento: string;
//   precio_venta: number;
//   id_Presentacion: number;
// }

// interface PedidosProps {

//   cantidades: { [key: number]: { cantidad: number } };
//   setCantidades: React.Dispatch<
//     React.SetStateAction<{ [key: number]: { cantidad: number } }>
//   >;
// }



// export default function Pedidos({
//   // pedido,
//   // setPedido,
//   cantidades,
//   setCantidades,
// }: PedidosProps) {
//   const { loged, pedido, setPedido } = useAuth();
//   const [data, setData] = useState([]);
//   const [error, setError] = useState<string | null>(null);



//   const listarLotes = async () => {
//     try {
//       const res = await fetch(`http://localhost:8000/api/lotes`);
//       if (!res.ok) {
//         throw new Error(`Error en la solicitud: ${res.statusText}`);
//       }
//       const result = await res.json();
//       setData(result.data);
//       // console.log(result.data);
//     } catch (err) {
//       setError((err as Error).message);
//       console.log(error);
//     }
//   };

//   const realizarPedido = async () => {
//     try {

//       const body = {
//         lotes: pedido.map((item) => ({
//           lote: item.id,
//           cantidad: item.cantidad,
//         })),
//       };

//       const res = await fetch(`http://127.0.0.1:8000/api/registerCompraLote`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           "Authorization": `Bearer ${loged?.token}`,
//         },
//         body: JSON.stringify(body),
//       });

//       if (!res.ok) {
//         throw new Error(`Error en la solicitud: ${res.statusText}`);
//       }

//       const data = await res.json();
//       console.log(data);
//       setPedido([]);
//       setCantidades({});
//     } catch (err) {
//       setError((err as Error).message);
//     }
//   }

//   const lotesFiltrados = data.filter((lote: Lote) =>
//     pedido.some((item) => item.id === lote.id)
//   );

//   const lotesConCantidad = lotesFiltrados.map((lote: Lote) => {
//     const itemPrueba = pedido.find((item) => item.id === lote.id);
//     return { ...lote, cantidad: itemPrueba ? itemPrueba.cantidad : 0 };
//   });

//   const calcularTotal = () => {
//     // console.log(subtotales);
//     // return Object.values(subtotales).reduce((total, actual) => total + actual.subtotal, 0);
//     return pedido.reduce((total, item) => total + item.subtotal, 0);
//   };
//   return (
//     <Dialog>
//       <DialogTrigger asChild className="" >
//         <Button variant="default" className=" h-45 absolute top-120 right-30" onClick={listarLotes}>Ver Pedido</Button>
//       </DialogTrigger>
//       <DialogContent className="w-screen h-screen max-w-full !rounded-none !bg-transparent border-none p-0 gap-0">
//         <DialogHeader>
//           <DialogTitle className="hidden" />
//           <DialogDescription className="hidden" />
//         </DialogHeader>

//         <div className="w-screen flex md:flex-row flex-col overflow-y-auto bg-red-500">
//           <div className="min-h-screen max-h-auto w-screen relative">
//             {pedido.length > 0 ? (
//               <>
//                 {lotesConCantidad.map((lote) => (
//                   <div key={lote.id}>
//                     <h2>ID: {lote.id}</h2>
//                     <p>Descripción: {lote.descripcion}</p>
//                     <p>Stock: {lote.stock}</p>
//                     <p>Vencimiento: {lote.vencimiento}</p>
//                     <p>Precio: {lote.precio_venta}</p>
//                     <p>Cantidad:
//                       <input
//                         type="number"
//                         placeholder="0"
//                         className="w-50 mt-10"
//                         min="1"
//                         max={lote.stock}
//                         value={cantidades[lote.id]?.cantidad ?? lote.cantidad}
//                         onChange={(e) =>
//                           handleCantidadChange(lote.id, Number(e.target.value), setCantidades, lote.precio_venta, setPedido)
//                         }
//                       />
//                     </p>
//                     <p>
//                       Subtotal:{" "}
//                       {pedido[lote.id]?.subtotal ??
//                         pedido.find((item) => item.id === lote.id)?.subtotal ??
//                         ""}
//                     </p>
//                     <button
//                       className="bg-red-500 text-white px-10 py-4 mt-10 rounded"
//                       title="Eliminar del pedido"
//                       onClick={() => {
//                         borrarDePedido(lote.id, setPedido, setCantidades);
//                       }}
//                     >
//                       Eliminar
//                     </button>
//                   </div>
//                 ))}
//                 <p>Total a pagar = {calcularTotal()} </p>

//                 {calcularTotal() > 0 && (
//                   <Button variant="default" className="bg-green-500 text-white px-10 py-4 h-45 mt-10 rounded" onClick={realizarPedido}>Realizar Pedido</Button>
//                 )}
//               </>
//             ) : (
//               <p>No hay pedidos disponibles.</p>
//             )}

//             <div>
//               <DialogClose className="top-10 right-20 text-white absolute top-15 right-15" asChild>
//                 <button className="text-30 font-bold">X</button>
//               </DialogClose>
//             </div>

//           </div>



//         </div>
//       </DialogContent>
//     </Dialog >
//   );
// }
