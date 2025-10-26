//for

for (let i= 0; i<= 10; i++) {
    const element = i;
    if (element == 5) {
        // console.log("5 the best number");
        
    }
    // console.log(element);
    
}

for (let i = 0; i <= 10; i++) {
    console.log(`outer loop alue ${i}`);

  for (let j= 0; j<= 10; j++) {
    // console.log(`inner loop${j}`);
    console.log(i + '*'+ j + '=' +i*j);
    
  }
    
}



let myArry=["superman","batman","ironman"]
for (let index = 0; index < myArry.length; index++) {
    const element = myArry[index];
    // console.log(element);
    
}


//breaks and continue 

// for (let index = 1; index <= 20; index++) {
//     if (index==5) {
//         console.log(`detected 5`);
//         break
        
//     }
//     console.log(`balue of is ${index}`);
    
// }
for (let index = 1; index <= 20; index++) {
    if (index==5) {
        console.log(`detected 5`);
        continue
        
    }
    console.log(`value of is ${index}`);
    
}