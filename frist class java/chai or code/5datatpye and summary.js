//primitive

//7  type: string ,number, boolearn ,null,undefinde,symbol, bigInt

const score = 100;

const scoreValue=100.3;
const isLogeddIn =false;
const outSideTemp = null;
let usrEmail

const id =Symbol('123')
const anotherId=Symbol('123')
console.log(id ===anotherId);


// const bigNumber=232456676984927910000n


//Reference(non primitive ) type: Array ,functions, objects


const herose=["supperman", "ironman","beatman"];
let myobj={
    myname:"yasir",
    age:23,
}

const myFuntion=function(){
console.log("hello world");
}
console.log(typeof outSideTemp);


//stack (primitive ), heap (none primitive)
let myName="yasir ali";
let anotherName ="muddasir"
anotherName="arshad";
 
console.log(myName);
console.log(anotherName);


let userOne={
    usrEmail:"yasirjune@gmail.com",
    upi:"hihidowoefh"

}

let userTow= userOne

 userTow.email ="sainyasir122@Email.com"

console.log(userOne.email);
console.log(userTow.email);