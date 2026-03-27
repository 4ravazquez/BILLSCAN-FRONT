import { faker } from "@faker-js/faker";
import type { ProductType } from "../types/productApiTypes";

export class Product {
  async getAllProducts() {
    const products: ProductType[] = [];
    for (let i = 0; i < 100; i++) {
      const product = {
        id: faker.string.uuid(),
        image: faker.image.url(),
        name: faker.commerce.productName(),
        barcode: faker.commerce.upc(),
        description: faker.commerce.productDescription(),
        price: parseFloat(faker.commerce.price()),
        quantity: faker.number.int(100),
      };
      products.push(product);
    }
    return products;
  }
  async getProduct(): Promise<ProductType | null> {
    const product: ProductType = {
      id: faker.string.uuid(),
      image: faker.image.url(),
      name: faker.commerce.productName(),
      barcode: faker.commerce.upc(),
      description: faker.commerce.productDescription(),
      price: parseFloat(faker.commerce.price()),
      quantity: faker.number.int(100),
    };
    return product;
  }
}
