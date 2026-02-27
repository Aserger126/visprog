interface User {
    id: number;
    name: string;
    email?: string | undefined; 
    isActive: boolean;
}

function createUser(id: number, name: string, isActive: boolean = true, email?: string): User {
    return { 
        id,        
        name,      
        email,    
        isActive   
    };
}

const user1 = createUser(1, "Alice"); 
console.log("Задание 1 - пользователь 1:", user1);

const user2 = createUser(2, "Bob", false, "bob@example.com"); 
console.log("Задание 1 - пользователь 2:", user2);


//////////////////////////////////////////////////////////////////////////////


type Genre = 'fiction' | 'non-fiction';  

interface Book {
    title: string;     
    author: string;    
    year?: number;     
    genre: Genre;      
}

function createBook(book: Book): Book {
    return book;
}

const book1 = createBook({
    title: "1984",
    author: "George Orwell",
    year: 1949,
    genre: "fiction"
});
console.log("Задание 2 - книга с годом:", book1);

const book2 = createBook({
    title: "Sapiens",
    author: "Yuval Noah Harari",
    genre: "non-fiction"
});
console.log("Задание 2 - книга без года:", book2);


//////////////////////////////////////////////////////////////////////////////

function calculateArea(shape: 'circle', radius: number): number;
                                                                   //////// два интерфейса типа как перегруз в си
function calculateArea(shape: 'square', side: number): number;

function calculateArea(shape: 'circle' | 'square', param: number): number {
    if (shape === 'circle') {
        return Math.PI * param * param;
    } else {
        return param * param;
    }
}

console.log("Задание 3 - площадь круга (r=5):", calculateArea('circle', 5));
console.log("Задание 3 - площадь квадрата (a=4):", calculateArea('square', 4));


//////////////////////////////////////////////////////////////////////////////

type Status = 'active' | 'inactive' | 'new';  // только эти три значения

function getStatusColor(status: Status): string {
    switch (status) {
        case 'active':
            return 'green';      
        case 'inactive':
            return 'gray';       
        case 'new':
            return 'blue';       
        default:
            // Эта ветка никогда не выполнится при правильном использовании,
            // но TypeScript требует обработки всех случаев
            const _exhaustiveCheck: never = status;
            return _exhaustiveCheck;
    }
}

console.log("Задание 4 - цвет для 'active':", getStatusColor('active'));
console.log("Задание 4 - цвет для 'new':", getStatusColor('new'));

//////////////////////////////////////////////////////////////////////////////

type StringFormatter = (str: string, uppercase?: boolean) => string;

const capitalizeFirst: StringFormatter = (str: string, uppercase?: boolean): string => {
    if (str.length === 0) return str;
    return str.charAt(0).toUpperCase() + str.slice(1);
};


const trimAndTransform: StringFormatter = (str: string, uppercase: boolean = false): string => {

    const trimmed = str.trim();

    return uppercase ? trimmed.toUpperCase() : trimmed;
};

console.log("Задание 5 - capitalizeFirst:", capitalizeFirst("hello world"));
console.log("Задание 5 - trimAndTransform:", trimAndTransform("  hello  ", true));

//////////////////////////////////////////////////////////////////////////////

function getFirstElement<T>(arr: T[]): T | undefined {
    return arr[0];  
}

const numbers = [1, 2, 3, 4, 5];
console.log("Задание 6 - первый элемент чисел:", getFirstElement(numbers));

const strings = ["a", "b", "c"];
console.log("Задание 6 - первый элемент строк:", getFirstElement(strings));

const empty: number[] = [];
console.log("Задание 6 - первый элемент пустого массива:", getFirstElement(empty));

//////////////////////////////////////////////////////////////////////////////

interface HasId {
    id: number;  
}

function findById<T extends HasId>(items: T[], id: number): T | undefined {
    // find возвращает первый элемент, удовлетворяющий условию, или undefined
    return items.find(item => item.id === id);
}

const users: User[] = [
    { id: 1, name: "Alice", isActive: true },
    { id: 2, name: "Bob", isActive: false, email: "bob@example.com" },
    { id: 3, name: "Charlie", isActive: true }
];

const foundUser = findById(users, 2);
console.log("Задание 7 - найденный пользователь:", foundUser);

const notFound = findById(users, 99);
console.log("Задание 7 - пользователь не найден:", notFound);

interface Product extends HasId {
    name: string;
    price: number;
}

const products: Product[] = [
    { id: 101, name: "Laptop", price: 999 },
    { id: 102, name: "Mouse", price: 25 }
];

const foundProduct = findById(products, 101);
console.log("Задание 7 - найденный продукт:", foundProduct);