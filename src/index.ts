let sales = 123_456_789;
let course: string = "Typescript";
let is_published: boolean = true;
let level;

// array
let numbers: number[] = [1, 2, 3];

// tuple
let user: [string, number] = ["mimi", 5];

// enum
const enum Size {
  Small = 1,
  Medium = 2,
  Large = 3,
}
let mySize: Size = Size.Large;
console.log(mySize);

// function
function calculate(income: number, taxYear = 2022): number {
  if (taxYear < 2022) return income * 1.2;
  return income * 1.5;
}
calculate(2000, 2023);

// objects or type alias
type Emplyee = {
  readonly name: string; // we can't modify
  age: number;
  isHavingAjob?: boolean; // not req, optional
  hobbies: string[];
};
let person: Emplyee = {
  name: "adjoa",
  age: 35,
  isHavingAjob: true,
  hobbies: ["singer", "dancing", "reading", "sleeping"],
};

// ************
// advance types
// ************

// union types
// *there can be array of union type
let userId: number | string;
userId = 123;
userId = "abc";
console.log(userId);

// Nullable types
let username: string | null;
let age: number | null;
function nullableType(username: string | null) {
  if (username === null) {
    console.log(`hello there stranger`);
  } else {
    console.log(`hello there ${username}`);
  }
}

// intersection type
type FirstType = {
  name: string;
  age: number;
};
type secondType = {
  address: string;
  hobbies: string[];
};

type ComboType = FirstType & secondType;

const human: ComboType = {
  name: "ama",
  age: 84,
  address: "kpaheb st js",
  hobbies: ["singing", "dancing"],
};

// Tuple
// * we can reassign tuples
let article: readonly [number, string, boolean] = [36, "carrots", true];
// destructuring tuple
const [id, title, published] = article;
console.log(id);

// interface
interface person1 {
  name: string;
  age: number;
}
interface person1 {
  address: string;
}
const john: person1 = {
  name: "lolg",
  age: 34,
  // ✅ This works — interfaces merge automatically
  address: "hsybyuhb 263",
};

// Literal types
let temp: "hot" | "cold";
temp = "hot"; // ✅
temp = "cold"; // ✅
// temp = "warm";  // ❌ Error
