const userEmail =[]


if (userEmail) {
    console.log("got user eamil");

}else{
    console.log("don't have a user eamil ");
}




//falsy value

//false,0,-0,BigInt,null,undefined,0n,"",NaN,

//truely value
//"0",'fals',"",[],{}function(){} 



if (userEmail.length===0) {
    console.log("arry is empty");
    
}

const emptyobj={}
if (Object.keys(emptyobj).length===0) {
    console.log("objec is empty");
    
}


//nullish coalescing operator(??):null undefined 

let vall1;
// vall1=5 ?? 10

// vall1=null??10
vall1=undefined??10


console.log(vall1);

//terniary operator

// condition ? true :false

const iceTeaprice=100
iceTeaprice<=80 ?console.log("less than 80"):console.log("more than 80");

