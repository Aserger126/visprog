export interface User {
    id: number;
    name: string;
    email?: string | undefined; 
    isActive: boolean;
}

export function createUser(id: number, name: string, isActive: boolean = true, email?: string): User {
    return { 
        id,        
        name,      
        email,    
        isActive   
    };
}

export const user1 = createUser(1, "Alice"); 
console.log("Задание 1 - пользователь 1:", user1);

export const user2 = createUser(2, "Bob", false, "bob@example.com"); 
console.log("Задание 1 - пользователь 2:", user2);

export type Genre = 'fiction' | 'non-fiction';  

export interface Book {
    title: string;     
    author: string;    
    year?: number;     
    genre: Genre;      
}

export function createBook(book: Book): Book {
    return book;
}

export const book1 = createBook({
    title: "1984",
    author: "George Orwell",
    year: 1949,
    genre: "fiction"
});
console.log("Задание 2 - книга с годом:", book1);

export const book2 = createBook({
    title: "Sapiens",
    author: "Yuval Noah Harari",
    genre: "non-fiction"
});
console.log("Задание 2 - книга без года:", book2);

export function calculateArea(shape: 'circle', radius: number): number;
export function calculateArea(shape: 'square', side: number): number;
export function calculateArea(shape: 'circle' | 'square', param: number): number {
    if (shape === 'circle') {
        return Math.PI * param * param;
    } else {
        return param * param;
    }
}

console.log("Задание 3 - площадь круга (r=5):", calculateArea('circle', 5));
console.log("Задание 3 - площадь квадрата (a=4):", calculateArea('square', 4));

export type Status = 'active' | 'inactive' | 'new';

export function getStatusColor(status: Status): string {
    switch (status) {
        case 'active':
            return 'green';      
        case 'inactive':
            return 'gray';       
        case 'new':
            return 'blue';       
        default:
            const _exhaustiveCheck: never = status;
            return _exhaustiveCheck;
    }
}

console.log("Задание 4 - цвет для 'active':", getStatusColor('active'));
console.log("Задание 4 - цвет для 'new':", getStatusColor('new'));

export type StringFormatter = (str: string, uppercase?: boolean) => string;

export const capitalizeFirst: StringFormatter = (str: string, uppercase?: boolean): string => {
    if (str.length === 0) return str;
    return str.charAt(0).toUpperCase() + str.slice(1);
};

export const trimAndTransform: StringFormatter = (str: string, uppercase: boolean = false): string => {
    const trimmed = str.trim();
    return uppercase ? trimmed.toUpperCase() : trimmed;
};

console.log("Задание 5 - capitalizeFirst:", capitalizeFirst("hello world"));
console.log("Задание 5 - trimAndTransform:", trimAndTransform("  hello  ", true));

export function getFirstElement<T>(arr: T[]): T | undefined {
    return arr[0];  
}

export const numbers = [1, 2, 3, 4, 5];
console.log("Задание 6 - первый элемент чисел:", getFirstElement(numbers));

export const strings = ["a", "b", "c"];
console.log("Задание 6 - первый элемент строк:", getFirstElement(strings));

export const empty: number[] = [];
console.log("Задание 6 - первый элемент пустого массива:", getFirstElement(empty));

export interface HasId {
    id: number;  
}

export function findById<T extends HasId>(items: T[], id: number): T | undefined {
    return items.find(item => item.id === id);
}

export const users: User[] = [
    { id: 1, name: "Alice", isActive: true },
    { id: 2, name: "Bob", isActive: false, email: "bob@example.com" },
    { id: 3, name: "Charlie", isActive: true }
];

export const foundUser = findById(users, 2);
console.log("Задание 7 - найденный пользователь:", foundUser);

export const notFound = findById(users, 99);
console.log("Задание 7 - пользователь не найден:", notFound);

export interface Product extends HasId {
    name: string;
    price: number;
}

export const products: Product[] = [
    { id: 101, name: "Laptop", price: 999 },
    { id: 102, name: "Mouse", price: 25 }
];

export const foundProduct = findById(products, 101);
console.log("Задание 7 - найденный продукт:", foundProduct);