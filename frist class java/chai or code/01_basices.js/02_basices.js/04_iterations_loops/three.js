//for of


//["","",""]
//[{},{},{}]


const arr=[1,2,3,4,5]
for (const num of arr) {
    // console.log(num);
    
}


const greething ="hello world!"
for (const greet of greething) {
    // console.log(`each  char is ${greet}` );
    
}

//Map  

// const map = new Map();
// map.set("pak","pakistan")
// map.set("usa","united states amrica")
// map.set("fr","france ")
// console.log(map);
// for (const [key,value] of map) {
//     console.log(key,':-', value)
    
// }
const myObject = {
    game1: 'ANF',
    game2:`spiderman`

}
 for (const [key  , value]  of myObject) {
    console.log(key, :- ,value);

    
 }