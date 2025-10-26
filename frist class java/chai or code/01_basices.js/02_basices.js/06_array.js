const user = {
    username:"yasir ali",
    price:999,
    welcomMessage: function(){
        console.log(`${this.username} , welcom to Website`);
        console.log(this);
    }

    

}
// user.welcomMessage()
// user.username ="sam"
// user.welcomMessage()
// console.log(this);


// function chai() {
//     let username ="yasir ali"
//     console.log(this);
    
// }
//  chai()



//  const chai =function(){
//     let username= "yasir ali"
//     console.log(this.username);
//  }

 const chai = () => {
    let username = "yasir ali"
    console.log(this);

 }

//  chai()



// const addTow = (num1,num2) => {
//  return num1+num2
// }


// const addTow = (num1,num2) => (num1+num2)
const addTow = (num1,num2) => ({username:"yasir ali "})
   
console.log(addTow(3,4))


 const myArray=[3,4,5,6,7,8]
 myArray .forEach (function(){
    
 })