/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Login from "./sections/login";


export const generateMetadata = (): Metadata => {
  const pageTitle = "Inicio - Farmagold";
  const padeDescription =
    "Bienvenido a Farmagold, su mejor opción para medicamentos y productos de tocador.";
  return {
    title: pageTitle,
    description: padeDescription,
  };
};
export default function Page() {
  return (
    <section>
      <div className="w-full min-h-screen pb-20 max-h-auto flex items-center justify-center bg-white">
        <Login />
      </div>
    </section>
  );
}
