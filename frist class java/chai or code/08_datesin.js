//dates

let myDates= new Date()
console.log(myDates.toString());
console.log(myDates.toDateString());
console.log(myDates.toJSON());
console.log(myDates.toLocaleTimeString());
console.log(myDates.toISOString());

console.log(typeof myDates);

//let myCreateDates=new Date(24 ,0, 30);
//let myCreateDates=new Date(24 ,0, 30,5,3);
let myCreateDates=new Date("01-15-2024");



let myTimeStamp = Date.now()
// console.log(myTimeStamp)
// console.log(myCreateDates.getTime());

//console.log(Math.floor(Date.now()/1000));


let newDate= new Date();
console.log(newDate);
console.log(newDate.getDate());
console.log(newDate.getMonth());
console.log(newDate.getFullYear());

//`${newDate.getDate()}and the time `
newDate.toLocaleString(`default`,{
    weekday:"long"
})




