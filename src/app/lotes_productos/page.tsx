import type { Metadata } from "next";
import PageLotesProductos from "./sections/page";
export const generateMetadata = (): Metadata => {
  const pageTitle = "Pedidos - Farmagold";
  const pageDescription =
    "Bienvenido a Farmagold, su mejor opción para medicamentos y productos de tocador.";
  return {
    title: pageTitle,
    description: pageDescription,
  };
};

export default function Page() {

  return (
    <PageLotesProductos />
  );

}