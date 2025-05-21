export async function getPageData(page: string) {
  try {
    const res = await fetch(`http://127.0.0.1:8000/api/pages/show/${page}`, {
      cache: "no-store", // Evita cache en dev
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) {
      const errorData = await res.json(); // <-- leer detalle del error
      console.error("Error del servidor:", errorData);
      throw new Error(errorData.message || res.statusText);
    }

    const data = await res.json();

    if (Array.isArray(data) && data.length > 0 && data[0]?.contenido) {
      return JSON.parse(data[0].contenido) || {};
    } else {
      return {};
    }
  } catch (error) {
    console.error("Error:", error);
    alert(`Error al hacer fetch de ${page}`);
    return {}; // Siempre devolver un objeto para evitar errores
  }
}
