import type { AlbaranesType } from "../types/albaranesApiTypes";

export class Albaran {
  async getAllAlbaranes() {
    const token = localStorage.getItem("token");
    const fetchAlbaranes = await fetch("http://localhost:8000/api/albaranes", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (fetchAlbaranes.ok) {
      const data = await fetchAlbaranes.json();
      return data;
    }

    return [];
  }

  async getAlbaran(id: string): Promise<AlbaranesType | null> {
    const token = localStorage.getItem("token");

    const fetchAlbaran = await fetch(
      `http://localhost:8000/api/albaranes/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    if (!fetchAlbaran.ok) return null;

    return await fetchAlbaran.json();
  }

  async getLineasAlbaran(id: string) {
    const token = localStorage.getItem("token");

    const fetchLineas = await fetch(
      `http://localhost:8000/api/albaranes/${id}/lineas`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    if (!fetchLineas.ok) return null;

    return await fetchLineas.json();
  }

  async createAlbaran(data: {
    bill_number?: string;
    /* date: string;
    empresa_id: number;
    user_id: number; */
  }) {
    const token = localStorage.getItem("token");

    const response = await fetch("http://localhost:8000/api/albaranes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Error al crear el albarán");
    }

    return await response.json();
  }

  async updateAlbaran(
    id: string,
    data: {
      bill_number: string;
      /* date: string; */
      /*  empresa_id: number;
      user_id: number; */
    },
  ) {
    const token = localStorage.getItem("token");

    const response = await fetch(`http://localhost:8000/api/albaranes/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Error al actualizar el albarán");
    }

    return await response.json();
  }

  async deleteAlbaran(id: string) {
    const token = localStorage.getItem("token");

    const response = await fetch(`http://localhost:8000/api/albaranes/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error("Error al eliminar el albarán");
    }

    return true;
  }
}
