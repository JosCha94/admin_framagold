export async function getPageData(page: string) {
  const res = await fetch(`http://localhost:8000/api/pages/show/${page}`, {
    cache: "no-store", // Evita cache en dev
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || res.statusText);
  }

  if (Array.isArray(data) && data.length > 0 && data[0]?.contenido) {
    return JSON.parse(data[0].contenido) || {};
  } else {
    return {};
  }
}

export async function obtenerCategorias() {
  const response = await fetch("http://localhost:8000/api/categorias/listar", {
    credentials: "include",
    headers: { "Content-Type": "application/json" },
  });

  const jsonData = await response.json();

  if (!response.ok) {
    throw {
      status: response.status,
      message: jsonData.message || response.statusText,
    };
  }

  return jsonData.data;
}

export async function obtenerProductos() {
  const response = await fetch(`http://localhost:8000/api/productos/listar`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });
  const jsonData = await response.json();

  if (!response.ok) {
    throw {
      status: response.status,
      message: jsonData.message || response.statusText,
    };
  }

  return jsonData.data;
}

export async function obtenerPresentaciones() {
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
    throw {
      status: response.status,
      message: jsonData.message || response.statusText,
    };
  }

  return jsonData.data;
}

export async function obtenerPresentacionesComerciales() {
  const response = await fetch(
    "http://localhost:8000/api/presentaciones_comercial/listar",
    {
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  const jsonData = await response.json();

  if (!response.ok) {
    throw {
      status: response.status,
      message: jsonData.message || response.statusText,
    };
  }

  return jsonData.data;
}

export async function obtenerFormasFarmaceuticas() {
  const response = await fetch(
    "http://localhost:8000/api/formas_farmaceuticas/listar",
    {
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  const jsonData = await response.json();

  if (!response.ok) {
    throw {
      status: response.status,
      message: jsonData.message || response.statusText,
    };
  }

  return jsonData.data;
}

export async function obtenerUnidadesMedida() {
  const response = await fetch(
    "http://localhost:8000/api/unidades_medida/listar",
    {
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  const jsonData = await response.json();

  if (!response.ok) {
    throw {
      status: response.status,
      message: jsonData.message || response.statusText,
    };
  }

  return jsonData.data;
}

export async function obtenerProveedores() {
  const response = await fetch("http://localhost:8000/api/proveedores/listar", {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const jsonData = await response.json();

  if (!response.ok) {
    throw {
      status: response.status,
      message: jsonData.message || response.statusText,
    };
  }

  return jsonData.data;
}

export async function obtenerMarcas() {
  const response = await fetch("http://localhost:8000/api/marcas/listar", {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const jsonData = await response.json();

  if (!response.ok) {
    throw {
      status: response.status,
      message: jsonData.message || response.statusText,
    };
  }

  return jsonData.data;
}

export async function obtenerRoles() {
  const response = await fetch("http://localhost:8000/api/roles/listar", {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const jsonData = await response.json();

  if (!response.ok) {
    throw {
      status: response.status,
      message: jsonData.message || response.statusText,
    };
  }

  return jsonData.data;
}

interface pageProps {
  p_page: string;
  p_content: {
    [key: string]:
      | string
      | string[]
      | { txt: string }[]
      | { img: string; txt: string }[]
      | { title: string; txt: string }[]
      | { ico: string; txt: string; link: string; tipo: string }[]
      | null;
  };
  p_content_o: {
    [key: string]:
      | string
      | string[]
      | { txt: string }[]
      | { img: string; txt: string }[]
      | { title: string; txt: string }[]
      | { ico: string; txt: string; link: string; tipo: string }[]
      | null;
  };
}

export async function savePage({ p_page, p_content, p_content_o }: pageProps) {
  const response = await fetch("http://localhost:8000/api/pages/register", {
    method: "POST",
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
    throw {
      status: response.status,
      message: data.message || response.statusText,
      code: data.code || null,
    };
  }

  return {
    status: data.status,
    message: data.message,
  };
}
