 

 var c=300
 let a=300

if (true){
    let a=10  
    const b =20 
    var c=30
    console.log("INNER: ", a);
    function addnum() {
        
    }

}

// console.log(a);
// console.log(b)
// console.log(c);


function one (){
     const username="yasir ali";
     function tow(){
        const website ="you tube"
        console.log(username);

     }
    //  console.log(website);
    //   tow()
}
one()

if (true) {
    const username="yasir ali"
    if (username==="yasir ali") {
        const website=" youtube"
        console.log(username+website);
        
    }
    // console.log(website);
    
}
//  console.log(username);




console.log(addOne(5));
function addOne(num) {
    return  num +1
    
}

addTow(5);
const addTow= function(num) {
    return num+2
    
}