// Problem 1

const filterEverNumbers = (arr: number[]) : number[] => {
  return arr.filter((element) => {
    return element % 2 === 0;
  });
};

filterEverNumbers([1, 2, 3, 4, 5, 6])

//Problem 2

const reverseString = (item: string): string => {
  return (item = item.split("").reverse().join(""));
};

reverseString("typescript");


// Problem 3

type StringOrNumber = string | number;

const checkType = (item: StringOrNumber): string => {
  if (typeof item === "string") return "String";
  else return "Number";
};
checkType(2);


// Problem 4

const user = { id: 1, name: "John Doe", age: 21 };

const getProperty = <T>(object: T, key: keyof T) => {
  return object[key];
};

getProperty(user, "name");


// Problem 5

const myBook = {
  title: "TypeScript Guide",
  author: "Jane Doe",
  publishedYear: 2024,
};

interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

const toggleReadStatus = (item: Book, isRead: boolean = true) => {
  return { ...item, isRead };
};

toggleReadStatus(myBook);


// Problem 6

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

  getDetails() {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

const student = new Student("Alice", 20, "A");
student.getDetails();

// Problem 7

const getIntersection = (arr1: number[], arr2: number[]) => {
  const set = new Set(arr1);
  const result: number[] = [];
  arr2.forEach((item: number) => {
    if (set.has(item)) {
      result.push(item);
    }
  });
  return result;
};

getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);
