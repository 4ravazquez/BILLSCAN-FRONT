import type { AlbaranesType } from "../types/albaranesApiTypes";

export class Albaran {
  async getAllAlbaranes() {
    const token = localStorage.getItem("token");
    console.log(token);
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
}
