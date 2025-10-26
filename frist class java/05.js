//  const name="ahmed";
//  const age=20

//  function myFunction1(){
//  document.write(`your name is ${name} and your age is ${age}<br>`);
//  }
//  myFunction1();
//  function myFunction2( value1, value2){
//  document.write(`your name is ${value1}, and your age is ${value2} <br>`)
//  }
// myFunction2( "talha",30);
// myFunction2("arshad",52);

 function mul(num1,num2){
       
       document.write(` ${num1} * ${num2} =` + num1 * num2) 
 }  
mul(400,50); 


function sub(num3, num4) {
    document.write(`${num3} - ${num4} =  ${num3 - num4}`);
}

sub(80, 60);


 
 function div(num5,num6){
    document.write(`${num5}/ ${num6}=`+num5/num6)
 }
 div (20,5)
 
 const calc=(type="add",num1=10,num2=30)=>{
    if(type=="add"){
    document.write(`${num1}+${num2}=${num1 +num2}`)
 }
 else if(type=="sub"){
 document.write( `<h1>${num1}-${num2}+${num1-num2}<h1>`)
 }
 else if(type="mul"){
    document.write(`<h1>${num1}*${num2}=${num1*num2}`)
 }
 else if(type="divid"){
    document.write(`<h1>${num1}/${num2}=${num1/num2}`)
 }
}
const type=prompt(`enter your number`)