let message: String = "Hello";
console.log (message);
// message = true

// primitive types 
let booleanVar: boolean = true 
let numberVar : number = 45
let symbolVar: symbol = Symbol("unique");
let nullVar: null = null
let undefinedVar: undefined = undefined
let bigInt: BigInt = 1234567345n
let anyVar: any = "coud be anything"
anyVar = anyVar + 300

let unknownVar: unknown = "Unknown type"
// unKnownVar = unKnownVar + 2345
// any can be anything, unknoen needs type assertion 


// Array 
let score: number[] = [100,200,300];

// tuples 
let students: [string,number] = ["Alice", 56]

// Union type 
let id: String | number
id = "Hello";
console.log(id)
id = 1002
console.log(id)
// id = false; //Error

// Functions 
function add(num1: number, num2: number):String{
    let sum: number = num1 + num2;
    return `Sum id ${sum}`;
}

let result: String = add(10,20)
console.log(result)

const great = (name: String = "guest"): void => {
    console.log(`Hello , ${name}`)
}

great()


// Object defination 
// 1. Object Literal 
let userDetails : {name: String, age: number, desc?: String} = {
    name: "Bob",
    age : 24,
    // desc: "A developer" , // optional 
    // isActive : false, //Error
}
console.log(userDetails)

// 2. interfaces 
interface Product {
    id: number,
    name: String | number,
    price: number | null,
    description?: String // Optional
}

let product1: Product = {
    id: 3,
    name: "laptop",
    price: 3433,
}
console.log(product1)

// 3. Type Aliases 
type Employee = {
    empId : number;
    empName: String,
    isPermanent?: boolean,
    product? : Product
}

let employee1: Employee = {
    empId: 2,
    empName : "Charlie",
    isPermanent: true,
    product:product1
}

console.log(employee1)

// Generics 
function identity<T>(arg: T): T{
    return arg
}

let output1: string = identity<string>("Generic String")
console.log(output1)
let output2: number = identity<number>(123)
console.log(output2);


// Enum
enum Role{
    Admin,
    User,
    Guest
}

let userRole: Role = Role.Admin;
console.log(userRole); //enum index
console.log(Role[userRole]) // enum value 

let role: string = "Admin";
console.log(role === "admin")
console.log(Role.Admin === userRole)


interface User{
    id: number;
    name:string
    role: Role;
}

let update: Partial<User> = {
    id : 1
};
console.log(update)

let readonlyUser: Readonly<User> = {
    id: 1,
    name: "Reasdonly User",
    role: Role.User
}
// ReadonlyUser.id = 2; //Error 
console.log(readonlyUser);


// Tasks 
// Create enum for car types : sedan,SUV,Truck,Coupe
// Create type carmodel
// name:String. description: String
// create an interface for a car with properties 
// make: String,model: carModel,
// year: number or string,
// type:carType, and isElectric(optional)
// create a array of cars with at least 3 car objects .
// filter the cars whose year is greater than 2015


enum CarType {
    Sedan,
    SUV,
    Truck,
    Coupe
}

type CarModel = {
    name : String,
    description : String,
}

interface carPrp{
    make: string,
    model: CarModel;
    year: number | String,
    type: CarType;
    isElectric?: Boolean
}

let carArr: carPrp[] = [{
    make: "Toyota",
    model : {name: "tesla",description:"Itsf comfortable"},
    year: 2018,
    type: CarType.Sedan,
    isElectric: false
}]
