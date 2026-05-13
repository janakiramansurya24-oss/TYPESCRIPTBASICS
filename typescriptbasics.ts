                            // ---------------------------------------------
                            // -----------TypeScript Basic------------------
                            // ---------------------------------------------

//* TypeScript is a superset of JavaScript that adds static typing to the language.
//* TypeScript code is transpiled to JavaScript, which can run in any browser or JavaScript environment.
//* TypeScript provides type annotations that allow developers to specify the types of variables, function parameters, and return values, which helps catch errors during development and improves code readability.

//1. numbers
// * TypeScript has a number type that can represent both integers and floating-point numbers.
   let age: number = 25;
   console.log(age);
//-------------------------------------------------------------------------------------------------
 //2. strings
//  * TypeScript has a string type that represents textual data. Strings can be defined using single quotes, double quotes, or backticks (for template literals).
   let name: string = "surya";
   console.log(name);
//-------------------------------------------------------------------------------------------------
 //3. boolean
//  * TypeScript has a boolean type that can only have two values: true or false.

    let isStudent: boolean = true;
    console.log(isStudent);
//-------------------------------------------------------------------------------------------------
//4.var example
// * var is function-scoped and can be redeclared and updated. It is generally recommended to use let or const instead of var to avoid issues with variable hoisting and scope. 
    var city: string = "chennai";
    console.log(city);
//--------------------------------------------------------------------------------------------------
//5.let example 
// * let is block-scoped and can be updated but not redeclared within the same scope. It is a safer alternative to var for variable declarations.
    let country: string = "india";
    console.log(country);
//--------------------------------------------------------------------------------------------------
//6.const example
// * const is block-scoped and cannot be updated or redeclared. It is used for variables that should not change after they are assigned a value.
    const pi: number = 3.14;
    console.log(pi);
//--------------------------------------------------------------------------------------------------
//7.any type
//* any is a type that can hold any value. It is useful when you don't know the type of a variable at the time of writing code, but it should be used with caution as it can lead to runtime errors if not used properly.
    let Value: any = 10;
    console.log(Value);
    Value = "hello";
    console.log(Value);
//--------------------------------------------------------------------------------------------------
//8.unknown type
//* unknown is a type-safe counterpart of any. It can hold any value, but you cannot perform operations on it without first asserting its type.   
    let unknownValue: unknown = 10;
    console.log(unknownValue);
    unknownValue = "hello";
    console.log(unknownValue);
//--------------------------------------------------------------------------------------------------
//9.undefined type
//* undefined is a type that represents the absence of a value. It is the default value of uninitialized variables and can also be explicitly assigned to variables.
    let userName: string | undefined = undefined;
    console.log(userName);
    userName = "surya";
    console.log(userName);
//--------------------------------------------------------------------------------------------------
//10.enum type
// * enum is a way to define a set of named constants. It can be used to represent a collection of related values, such as days of the week, colors, or directions.
enum Direction {
    Up,
    Down,
    Left,
    Right
}
let move: Direction = Direction.Up;
console.log(move);
//--------------------------------------------------------------------------------------------------
//11.array of strings
// * TypeScript has a built-in array type that can hold multiple values of the same type. You can define an array using square brackets [] and specify the type of the elements.
    let fruits: string[] = ["apple", "banana", "orange"];
    console.log(fruits);
//--------------------------------------------------------------------------------------------------
//12.array of numbers
// * You can also define an array of numbers using the same syntax as for strings, but with the number type instead. 
    let scores: number[] = [90, 80, 70];
    console.log(scores);
//--------------------------------------------------------------------------------------------------
//13.array of booleans
// * Similarly, you can define an array of booleans using the boolean type.
let flags: boolean[] = [true, false, true];
console.log(flags);
//--------------------------------------------------------------------------------------------------
//14.array of any type
// * If you want to define an array that can hold values of any type, you can use the any type for the elements.
let mixedArray: any[] = [1, "hello", true];
console.log(mixedArray);
//--------------------------------------------------------------------------------------------------
//15.tuple
//* A tuple is a fixed-length array that can contain elements of different types. It is defined using square brackets [] and the types of the elements are specified in order.
let person: [string, number] = ["surya", 25];
console.log(person);
//--------------------------------------------------------------------------------------------------
//16. function with type annotations
// * TypeScript allows you to add type annotations to function parameters and return values. This helps catch errors during development and improves code readability.
function add(a: number, b: number): number {
    return a + b;
}
console.log(add(5, 10));
//--------------------------------------------------------------------------------------------------
//17. function with optional parameters
//  * In TypeScript, you can define optional parameters in a function by adding a question mark ? after the parameter name. Optional parameters can be omitted when calling the function.
function greet(name: string, greeting?: string): string {
    if (greeting) {
        return `${greeting}, ${name}!`;
    } else {
        return `Hello, ${name}!`;
    }
}
console.log(greet("surya"));
console.log(greet("surya", "Hi"));
//--------------------------------------------------------------------------------------------------
//18. function with default parameters
// * TypeScript allows you to define default values for function parameters. If a parameter is not provided when calling the function, the default value will be used.
function multiply(a: number, b: number = 1): number {
    return a * b;
}
console.log(multiply(5));
console.log(multiply(5, 2));
//--------------------------------------------------------------------------------------------------
//19. function with rest parameters
// * Rest parameters allow you to represent an indefinite number of arguments as an array. You can use the rest parameter syntax ... followed by the parameter name to define a rest parameter in a function.
function sum(...numbers: number[]): number {
    return numbers.reduce((total, num) => total + num, 0);
}
console.log(sum(1, 2, 3, 4, 5));
//--------------------------------------------------------------------------------------------------
//20. function with return type void
// * A function with a return type of void does not return any value. It is typically used for functions that perform side effects, such as logging or modifying data.
function logMessage(message: string): void {
    console.log(message);
}
logMessage("This is a log message.");
//--------------------------------------------------------------------------------------------------
//21. function with return type never
// * A function with a return type of never is a function that never returns a value. It is typically used for functions that throw an error or have an infinite loop.
function throwError(message: string): never {
    throw new Error(message);
}
//throwError("This is an error message.");
//--------------------------------------------------------------------------------------------------
//22. function with return type unknown
// * A function with a return type of unknown can return any value, but the type of the value is not known at compile time. You can use type assertions to specify the expected type of the return value when using it.
function getValue(): unknown {
    return "This is an unknown value.";
}
console.log(getValue());
//--------------------------------------------------------------------------------------------------
//23. function with return type any
function getAnyValue(): any {
    return 42;
}
console.log(getAnyValue());
//--------------------------------------------------------------------------------------------------
//24. function with return type string
function getStringValue(): string {
    return "This is a string value.";
}
console.log(getStringValue());
//--------------------------------------------------------------------------------------------------
//25. function with return type number
function getNumberValue(): number 
{
    return 3.14;
}
console.log(getNumberValue());
//--------------------------------------------------------------------------------------------------
//26. function with return type boolean
function getBooleanValue(): boolean 
{
    return true;
}
console.log(getBooleanValue());
//--------------------------------------------------------------------------------------------------
//27. function with return type array
function getArrayValue(): number[] {
    return [1, 2, 3, 4, 5];
}
console.log(getArrayValue());
//--------------------------------------------------------------------------------------------------
//28. function with return type tuple
function getTupleValue(): [string, number] {
    return ["surya", 25];
}
console.log(getTupleValue());
//--------------------------------------------------------------------------------------------------
//29. function with return type enum
enum Status {
    Success,
    Failure,
    Pending
}
function getStatus(): Status {
    return Status.Success;
}
console.log(getStatus());
//--------------------------------------------------------------------------------------------------
//30. function with return type union
function getUnionValue(): number | string {
    return Math.random() > 0.5 ? 42 : "hello";
}
console.log(getUnionValue());
//--------------------------------------------------------------------------------------------------
//31. function with return type intersection
interface A {
    a: number;
}
interface B {
    b: string;
}
function getIntersectionValue(): A & B {
    return { a: 42, b: "hello" };
}
console.log(getIntersectionValue());
//--------------------------------------------------------------------------------------------------
//32. function with return type void
function doSomething(): void {
    console.log("Doing something...");
}
doSomething();
//--------------------------------------------------------------------------------------------------
//33. function with return type never
function throwErrorMessage(): never 
{
    throw new Error("This is an error message.");
}
throwErrorMessage();
//--------------------------------------------------------------------------------------------------
//34. function with return type unknown
function getUnknownValue(): unknown {
    return "This is an unknown value.";
}
console.log(getUnknownValue());
//--------------------------------------------------------------------------------------------------
//35. class
class Animal {
    name: string;
    constructor(name: string) {
        this.name = name;
    }
    makeSound(): void {
        console.log(`${this.name} makes a sound.`);
    }
}
let dog = new Animal("dog");
dog.makeSound();
//--------------------------------------------------------------------------------------------------
//36. inheritance
class Dog extends
    Animal {
    constructor(name: string) {
        super(name);
    }
    bark(): void {
        console.log(`${this.name} barks.`);
    }
}
let myDog = new Dog("Buddy");
myDog.makeSound();
myDog.bark();
//--------------------------------------------------------------------------------------------------
//37. generics
function identity<T>(arg: T): T {
    return arg;
}
let output1 = identity<string>("hello");
console.log(output1);
let output2 = identity<number>(123);
console.log(output2);
//--------------------------------------------------------------------------------------------------
//38. assertions
let someValue: any = "this is a string";
let strLength: number = (someValue as string).length;
console.log(strLength);
//--------------------------------------------------------------------------------------------------
//39. interfaces 
interface Person {
    name: string;
    age: number;
}
let person1: Person = { name: "surya", age: 25 };
console.log(person1);
//--------------------------------------------------------------------------------------------------
//40.json
let jsonString: string = '{"name": "surya", "age": 25}';
let jsonObject: { name: string; age: number } = JSON.parse(jsonString);
console.log(jsonObject);
//--------------------------------------------------------------------------------------------------
