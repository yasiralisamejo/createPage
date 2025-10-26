//singleton
//oject creat

//object literal



const mysym= Symbol("key1")

const jsUser={
    name:"yasir",
    age:23,
    [mysym]:"key1",
    "full name":"yasir ali ",
    location:"karachi",
    Email:"yasirjun67@googl.come",
    isLoggedIn:false,
    lastLoggedIn:["monday","sunday"]



}
//  console.log(jsUser.Email);
//  console.log(jsUser["Email"]);
//  console.log(jsUser["full name"]);
//  console.log(jsUser[mysym]);

jsUser.Email ="yasirjune57@gamail.com"
// Object.freeze (jsUser)
jsUser.Email="sainyasir122@gamil.com"
// console.log(jsUser);


 jsUser.greeting = function (){

    console.log("hello js user ");
    
 }
 jsUser.greetingTow = function (){

    console.log(`hello js user ${this.name}`);
 }
  console.log(jsUser.greeting());
  console.log(jsUser.greetingTow());