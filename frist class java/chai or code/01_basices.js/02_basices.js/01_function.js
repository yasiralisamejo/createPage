function myName(){
    console.log("y");
    console.log("a");
    console.log("s"); 
    console.log("i");
    console.log("r");
    
}
//  myName()

//  function addTowNumber(number1,number2){
//     console.log(number1+number2);


// }


function addTowNumber(number1,number2){
    // let result = number1+number2
    // return result
     return number1+number2
}


  const result= addTowNumber(3,4)
//   console.log("result",result);


  function loginUserMessages(username){
    if(username===undefined){
        console.log("pleas enter a username");
        return

    }
    return `${username} just logged in `

  }
//   console.log(loginUserMessages("yasir"));
// console.log(loginUserMessages());



function calculateCartPrice(...num1){
    return num1

} 
console.log(calculateCartPrice(200,300,500));


const user ={
    username:"yasir",
    course:199,

}

function handleobject(anyobject){
    console.log(`user name is ${anyobject.username}and pric is ${anyobject.Price}`);

}
//handleobject(user)
handleobject({
    username:"yasir",
    Price:399
})


const newArray =[200,400 ,500,1000]

function returnSecondValue(getArray){
    return getArray[1]
}
console.log(returnSecondValue(newArray));