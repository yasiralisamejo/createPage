// const tinderUser= new Object()
const tinderUser={}

tinderUser.id="123abc"
tinderUser.name="sammy"
tinderUser.isLoggedIn = false


// console.log(tinderUser);

const regularUser ={
    email:"yasirjune@gmail.com",
    fullname: {
        userfullname:{
            firstname:"yasir",
            lastname:"ali" 
        }

    }
}

// console.log(regularUser.fullname?.userfullname)

const obj1={1:"a",2:"b"}
const obj2={3:"c",4:"d"}

// const obj3={obj1 ,obj2}
// const obj3=Object.assign({},obj1,obj2)
const obj3={...obj1,...obj2}
// console.log(obj3);


const users = [

    {
        id:1,
        email:"y@gail.com",
        
    },
    {
        id:1,
        email:"y@gail.com"
        
    },
    {
        id:1,
        email:"y@gail.com"
        
    },
]
  users [1].email
  console.log(tinderUser);
  console.log(Object.keys(tinderUser));
  console.log(Object.values(tinderUser));
  console.log(Object.entries(tinderUser));

  console.log(tinderUser.hasOwnProperty(`isLoggedIn`));



  const course={

     coursename:"js in urdu ",
     Price:"999",
     courseIntructor:"hitesh "


  }

 const {courseIntructor:intructor}=course
 console.log(intructor );



 {

    "coursename":"js in urdu ",
    "Price":"free",
    "courseIntructor":"hitesh "


 }