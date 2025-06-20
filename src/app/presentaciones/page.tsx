import PagePresentaciones from "./sections/page";
import type { Metadata } from "next";
export const generateMetadata = (): Metadata => {
  const pageTitle = "Admin Categorias - Farmagold";
  const padeDescription =
    "Bienvenido a Farmagold, su mejor opción para medicamentos y productos de tocador.";
  return {
    title: pageTitle,
    description: padeDescription,
  };
};
export default function Page() {
  return (
    <PagePresentaciones />
  );
}

