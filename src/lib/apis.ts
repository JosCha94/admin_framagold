export async function getPageData(page: string) {
  try {
    const res = await fetch(`http://localhost:8000/api/pages/show/${page}`, {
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

export async function obtenerCategorias() {
  try {
    const response = await fetch(
      "http://localhost:8000/api/categorias/listar",
      {
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const jsonData = await response.json();
    if (!response.ok) {
      return {
        error: true,
        status: response.status,
        message: jsonData.message || response.statusText,
      };
    }

    return jsonData.data;
  } catch (error) {
    console.error("Error:", error);
  }
}

export async function obtenerProductos() {
  try {
    const res = await fetch(`http://localhost:8000/api/productos/listar`, {
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const jsonData = await res.json();
    if (!res.ok) {
      return {
        error: true,
        status: res.status,
        message: jsonData.message || res.statusText,
      };
    }

    return jsonData.data;
  } catch (error) {
    console.error("Error:", error);
  }
}

export async function obtenerPresentaciones() {
  try {
    const response = await fetch(
      "http://localhost:8000/api/presentaciones/listar",
      {
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const jsonData = await response.json();
    if (!response.ok) {
      return {
        error: true,
        status: response.status,
        message: jsonData.message || response.statusText,
      };
    }

    return jsonData.data;
  } catch (error) {
    console.error("Error:", error);
  }
}

export async function obtenerMarcas() {
  try {
    const response = await fetch("http://localhost:8000/api/marcas/listar", {
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const jsonData = await response.json();
    if (!response.ok) {
      return {
        error: true,
        status: response.status,
        message: jsonData.message || response.statusText,
      };
    }

    return jsonData.data;
  } catch (error) {
    console.error("Error:", error);
  }
}

interface pageProps {
  p_page: string;
  p_content: {
    [key: string]:
      | string
      | string[]
      | { img: string; txt: string }[]
      | { ico: string; txt: string; link: string; tipo: string }[]
      | null;
  };
  p_content_o: {
    [key: string]:
      | string
      | string[]
      | { img: string; txt: string }[]
      | { ico: string; txt: string; link: string; tipo: string }[]
      | null;
  };
}

export async function savePage({ p_page, p_content, p_content_o }: pageProps) {
  try {
    const response = await fetch("http://localhost:8000/api/pages/register", {
      method: "POST", // Cambia a 'PUT' o 'PATCH' si estás actualizando datos
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        page: p_page,
        content: p_content,
        content_o: p_content_o,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      return {
        error: true,
        status: response.status,
        message: data.message || response.statusText,
      };
    }

    return {
      success: data.success,
      message: data.message,
    };
  } catch (error) {
    console.error("Error:", error);
  }
}
