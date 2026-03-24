import { faker } from "@faker-js/faker";
import type { AlbaranesType } from "../types/albaranesApiTypes";

export class Albaran {
  async getAllAlbaranes() {
    const albaranes: AlbaranesType[] = [];
    for (let i = 0; i < 100; i++) {
      const albaran = {
        id: faker.string.uuid(),
        billNumber: faker.finance.accountNumber(5),
        date: faker.date.past().toISOString(),
        enterprise: faker.company.name(),
        total: parseFloat(faker.commerce.price()),
      };
      albaranes.push(albaran);
    }
    return albaranes;
  }
  async getAlbaran() {
    const albaran: AlbaranesType = {
      id: faker.string.uuid(),
      billNumber: faker.finance.accountNumber(5),
      date: faker.date.past().toISOString(),
      enterprise: faker.company.name(),
      total: parseFloat(faker.commerce.price()),
    };
    return albaran;
  }
}
