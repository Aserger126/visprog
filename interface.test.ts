import { it, describe, expect } from "vitest";
import {
  createUser,
  createBook,
  calculateArea,
  getStatusColor,
  capitalizeFirst,
  trimAndTransform,
  getFirstElement,
  findById,
  type User,
  type Book,
  type HasId,
  type Product
} from "./interface";

describe("Тесты для лабораторной работы 1", () => {
  describe("Задание 1 - createUser", () => {
    it("создает пользователя со всеми полями", () => {
      const expectedUser: User = {
        id: 1,
        name: "Alice",
        email: "alice@example.com",
        isActive: true,
      };
      expect(createUser(1, "Alice", true, "alice@example.com")).toStrictEqual(expectedUser);
    });
    
    it("создает пользователя с isActive по умолчанию", () => {
      const expectedUser: User = {
        id: 2,
        name: "Bob",
        email: undefined,
        isActive: true,
      };
      expect(createUser(2, "Bob")).toStrictEqual(expectedUser);
    });
    
    it("создает пользователя с email и isActive=false", () => {
      const expectedUser: User = {
        id: 3,
        name: "Charlie",
        email: "charlie@example.com",
        isActive: false,
      };
      expect(createUser(3, "Charlie", false, "charlie@example.com")).toStrictEqual(expectedUser);
    });
  });
  
  describe("Задание 2 - createBook", () => {
    it("создает книгу с годом издания", () => {
      const expectedBook: Book = {
        title: "1984",
        author: "George Orwell",
        year: 1949,
        genre: "fiction"
      };
      expect(createBook({
        title: "1984", 
        author: "George Orwell", 
        year: 1949, 
        genre: "fiction"
      })).toStrictEqual(expectedBook);
    });
    
    it("создает книгу без года издания", () => {
      const expectedBook: Book = {
        title: "Sapiens",
        author: "Yuval Noah Harari",
        genre: "non-fiction"
      };
      expect(createBook({
        title: "Sapiens", 
        author: "Yuval Noah Harari", 
        genre: "non-fiction"
      })).toStrictEqual(expectedBook);
    });
  });
  
  describe("Задание 3 - calculateArea", () => {
    it("вычисляет площадь квадрата", () => {
      expect(calculateArea("square", 5)).toBe(25);
    });
    
    it("вычисляет площадь квадрата с дробными значениями", () => {
      expect(calculateArea("square", 2.5)).toBe(6.25);
    });
    
    it("вычисляет площадь круга", () => {
      expect(calculateArea("circle", 1)).toBe(Math.PI);
    });
    
    it("вычисляет площадь круга с дробным радиусом", () => {
      expect(calculateArea("circle", 2.5)).toBeCloseTo(Math.PI * 6.25, 5);
    });
    
    it("обрабатывает нулевые значения", () => {
      expect(calculateArea("square", 0)).toBe(0);
      expect(calculateArea("circle", 0)).toBe(0);
    });
  });
  
  describe("Задание 4 - getStatusColor", () => {
    it("возвращает green для active статуса", () => {
      expect(getStatusColor("active")).toBe("green");
    });
    
    it("возвращает gray для inactive статуса", () => {
      expect(getStatusColor("inactive")).toBe("gray");
    });
    
    it("возвращает blue для new статуса", () => {
      expect(getStatusColor("new")).toBe("blue");
    });
  });
  
  describe("Задание 5 - capitalizeFirst", () => {
    it("делает первую букву заглавной", () => {
      expect(capitalizeFirst("string")).toBe("String");
    });
    
    it("работает с несколькими словами", () => {
      expect(capitalizeFirst("hello world")).toBe("Hello world");
    });
    
    it("обрабатывает пустую строку", () => {
      expect(capitalizeFirst("")).toBe("");
    });
  });
  
  describe("Задание 5 - trimAndTransform", () => {
    it("удаляет пробелы по краям", () => {
      expect(trimAndTransform("  string   ")).toBe("string");
    });
    
    it("преобразует в верхний регистр при uppercase=true", () => {
      expect(trimAndTransform("  string   ", true)).toBe("STRING");
    });
    
    it("не преобразует при uppercase=false", () => {
      expect(trimAndTransform("  string   ", false)).toBe("string");
    });
    
    it("использует значение по умолчанию для uppercase", () => {
      expect(trimAndTransform("  test  ")).toBe("test");
    });
    
    it("обрабатывает пустую строку", () => {
      expect(trimAndTransform("")).toBe("");
      expect(trimAndTransform("", true)).toBe("");
    });
  });
  
  describe("Задание 6 - getFirstElement", () => {
    it("возвращает первый элемент массива чисел", () => {
      expect(getFirstElement<number>([1, 2, 3])).toBe(1);
    });
    
    it("возвращает первый элемент массива строк", () => {
      expect(getFirstElement<string>(["a", "b", "c"])).toBe("a");
    });
    
    it("возвращает undefined для пустого массива", () => {
      expect(getFirstElement<number>([])).toBeUndefined();
    });
  });
  
  describe("Задание 7 - findById", () => {
    const testItems: HasId[] = [
      { id: 5 },
      { id: 1 },
      { id: 3 },
      { id: 8 },
    ];
    
    const testUsers: User[] = [
      { id: 1, name: "Alice", isActive: true },
      { id: 2, name: "Bob", isActive: false, email: "bob@example.com" },
      { id: 3, name: "Charlie", isActive: true }
    ];
    
    const testProducts: Product[] = [
      { id: 101, name: "Laptop", price: 999 },
      { id: 102, name: "Mouse", price: 25 }
    ];
    
    it("находит элемент по ID", () => {
      expect(findById<HasId>(testItems, 8)).toStrictEqual({ id: 8 });
    });
    
    it("находит пользователя по ID", () => {
      const found = findById<User>(testUsers, 2);
      expect(found).toBeDefined();
      expect(found?.id).toBe(2);
      expect(found?.name).toBe("Bob");
    });
    
    it("находит продукт по ID", () => {
      const found = findById<Product>(testProducts, 101);
      expect(found).toBeDefined();
      expect(found?.id).toBe(101);
      expect(found?.name).toBe("Laptop");
    });
    
    it("возвращает undefined для несуществующего ID", () => {
      expect(findById<HasId>(testItems, 99)).toBeUndefined();
      expect(findById<User>(testUsers, 99)).toBeUndefined();
      expect(findById<Product>(testProducts, 999)).toBeUndefined();
    });
    
    it("работает с пустым массивом", () => {
      expect(findById<HasId>([], 1)).toBeUndefined();
    });
  });
});