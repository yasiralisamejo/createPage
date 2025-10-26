const marvels_heros = ["thor","superman","ironman"]
const dc_heros = ["spiderman","batman","fleshman"]

marvels_heros.push(dc_heros)

// console.log(marvels_heros);
// console.log(marvels_heros[3][1]);


// const all_heros = marvels_heros.concat(dc_heros)
// console.log(all_heros);

// const new_all_heros= [...marvels_heros, ...dc_heros]
// console.log(new_all_heros);


const another_array= [1,2,3,[4,5,6,],7,[6,7,[4,5,6,]]];
const reall_another_array= another_array.flat(Infinity)
console.log(reall_another_array);

console.log(Array.isArray("yasir"));
console.log(Array.from("yasir"));
console.log(Array.from({name:"yasir"}));


let score1= 100
let score2=200
let score3=300

console.log(Array.of(score1,score2,score3));
