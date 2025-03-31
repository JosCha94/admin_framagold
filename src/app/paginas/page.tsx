import type { Metadata } from "next";
import Pages from "./sections/pages";
export const generateMetadata = (): Metadata => {
  const pageTitle = "Admin Pages - Farmagold";
  const padeDescription =
    "Bienvenido a Farmagold, su mejor opción para medicamentos y productos de tocador.";
  return {
    title: pageTitle,
    description: padeDescription,
  };
};
export default function Page() {
  return (
    <Pages />
  );
}