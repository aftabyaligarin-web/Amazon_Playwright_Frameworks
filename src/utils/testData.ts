import { readFileSync, existsSync } from 'fs';
import path from 'path';
import ExcelJS from 'exceljs';
import faker from 'faker';

const DATA_DIR = path.resolve(process.cwd(), 'test-data');

export interface User {
  email: string;
  password: string;
  name: string;
  mobile?: string;
}

export interface Product {
  name: string;
  category: string;
  minPrice?: number;
  maxPrice?: number;
  brand?: string;
}

export interface Address {
  name: string;
  mobile: string;
  pincode: string;
  house: string;
  street: string;
  landmark: string;
  town: string;
  state: string;
  addressType: 'Home' | 'Office';
}

export class TestData {
  private static jsonCache = new Map<string, any>();

  static getJson<T = any>(fileName: string): T {
    const cacheKey = fileName;
    if (TestData.jsonCache.has(cacheKey)) {
      return TestData.jsonCache.get(cacheKey);
    }

    const filePath = path.join(DATA_DIR, fileName);
    if (!existsSync(filePath)) {
      throw new Error(`Test data file not found: ${filePath}`);
    }

    const raw = readFileSync(filePath, 'utf-8');
    const data: T = JSON.parse(raw);
    TestData.jsonCache.set(cacheKey, data);
    return data;
  }

  static randomUser(): User {
    return {
      email: faker.internet.email(),
      password: faker.internet.password(),
      name: faker.name.findName(),
      mobile: faker.phone.phoneNumber(),
    };
  }

  static randomProduct(): Product {
    const categories = ['Electronics', 'Fashion', 'Home & Kitchen', 'Books', 'Groceries', 'Beauty'];
    return {
      name: faker.commerce.productName(),
      category: faker.helpers.arrayElement(categories),
      minPrice: faker.random.number({ min: 500, max: 5000 }),
      maxPrice: faker.random.number({ min: 5000, max: 50000 }),
      brand: faker.company.companyName(),
    };
  }

  static randomAddress(): Address {
    return {
      name: faker.name.findName(),
      mobile: faker.phone.phoneNumber(),
      pincode: faker.address.zipCode('######'),
      house: faker.address.streetAddress(),
      street: faker.address.streetName(),
      landmark: faker.address.secondaryAddress(),
      town: faker.address.city(),
      state: faker.address.state(),
      addressType: faker.helpers.arrayElement(['Home', 'Office']),
    };
  }

  static async readExcel<T = any>(fileName: string, sheetName: string = 'Sheet1'): Promise<T[]> {
    const filePath = path.join(DATA_DIR, fileName);
    if (!existsSync(filePath)) {
      throw new Error(`Excel file not found: ${filePath}`);
    }

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet(sheetName);

    if (!worksheet) {
      throw new Error(`Worksheet '${sheetName}' not found in ${fileName}`);
    }

    const rows: T[] = [];
    worksheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) return;
      const values: Record<string, any> = {};
      row.eachCell((cell, colNumber) => {
        const header = worksheet.getRow(1).getCell(colNumber).value as string;
        values[header] = cell.value;
      });
      rows.push(values as T);
    });

    return rows;
  }

  static generateOtp(length: number = 6): string {
    return faker.random.number({ min: 100000, max: 999999 }).toString().padStart(length, '0');
  }

  static generateOrderId(): string {
    return `ORD-${faker.random.alphaNumeric(10).toUpperCase()}`;
  }
}
