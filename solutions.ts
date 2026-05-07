//question =>1
const filterEvenNumbers = (arr: number[]): number[] => {
    let newArr: number[] = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            newArr.push(arr[i]);
        }
    }
    return newArr;
};



//question =>2
const reverseString = (char: string): string => {
    let newChar = '';
    for (let i = char.length - 1; i >= 0; i--) {
        newChar += char[i];
    }
    return newChar;
};



//question=>3
type StringOrNumber = number | string;

const checkType = (text: StringOrNumber): string => {
    if (typeof text === 'string') {
        return 'String';
    }
    return 'Number';
};



//question 4
const getProperty = <T, K extends keyof T>(userInfo: T, key: K): T[K] => {
    return userInfo[key];
};


//question 5
interface Book {
    title: string;
    author: string;
    publishedYear: number;
}


const toggleReadStatus = (bookInfo: Book) => {
    return {
        ...bookInfo,
        isRead: true
    };
};


//question =>6
class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    grade: string;

    constructor(name: string, age: number, grade: string) {
        super(name, age);
        this.grade = grade;
    }

    getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    }
}


//question =>7
const getIntersection = (arr1: number[], arr2: number[]): number[] => {
    let newArr: number[] = [];
    for (let i = 0; i < arr1.length; i++) {
        if (arr2.includes(arr1[i]) && !newArr.includes(arr1[i])) {
            newArr.push(arr1[i]);
        }
    }
    return newArr;
};
