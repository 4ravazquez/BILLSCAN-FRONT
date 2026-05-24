export class AlbaranLinea {
  async create(data: {
    producto_id: number;
    quantity: number;
    albaran_id: number;
  }) {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:8000/api/albaran-lineas", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      throw new Error("Error creando línea de albarán");
    }

    return await res.json();
  }

  // Nuevo método
  async update(
    id: number,
    data: {
      producto_id: number;
      quantity: number;
    },
  ) {
    const token = localStorage.getItem("token");

    const res = await fetch(`http://localhost:8000/api/albaran-lineas/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      throw new Error("Error actualizando línea");
    }

    return await res.json();
  }

  async delete(id: number) {
    const token = localStorage.getItem("token");

    const res = await fetch(`http://localhost:8000/api/albaran-lineas/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      throw new Error("Error eliminando línea");
    }

    return true;
  }
}
