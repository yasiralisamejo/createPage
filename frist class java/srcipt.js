// const mainTag=document.getElementsByTagName("main")[0];
// function showPopup(){
//     mainTag.style.display="grid";

// }
// function hidePopup(){
//     mainTag.style.display="none";
// }
  





const mainTag = document.getElementsByTagName("main")[0];

 function showPopup() {
     mainTag.style.display = "grid";
 }

 function hidePopup() {
     mainTag.style.display = "none";
 } 




// function signup(){

// if(username.value==""){
//     errorMessages[0].innerText="Pleas enter your usernam";
//     return false;
//  }
//  else if(username.value){
//     errorMessages[0].innerText="Pleas enter your correct number"
//  }
//  else{
//     return true;
//  }

// }

 

 
 
function signup() {
    const username = document.getElementById("username"),
    email = document.getElementById("Email"),
     password = document.getElementById("Password"),
     confirmPassword = document.getElementById("confirmPassword");
     const errorMessages=document.getElementsByClassName("errorMessage");
  
     
    let fleg=1;
    if (username.value=="") {
      errorMessages[0].innerText="Pleas enter your name"
      return false;
    // fleg=0;

    } else{
      errorMessages[0].innerText= "";
    }
  
    // Email validation
    if (email.value =="") {
      errorMessages[1].innerText= "Please enter a email ";
      return false;
    // fleg=0;
    } else {
      errorMessages[1].innerText = "";
    }
  
        if (password.value=="") {
      errorMessages[2].innerText = "Please enter a password.";
      return false;
    // fleg=0;
    } else if(password.value.length >10 ){
      errorMessages[2].innerText = "Password must be atleast 10 characters ";
      return false
    // fleg=0;
    }else{
        errorMessages[2].innerText="";
    }
  
    
    if (confirmPassword.value==""){
        errorMessages[3].innerText ="Please enter a password again";
        return false;
        // fleg=0;
    } else if(password.value!=confirmPassword.value){
        errorMessages[3].innerText ="Pleas enter a orrect password";
         return false
        // fleg=0;
        
    }else{
        errorMessages[3].innerText="";
      }
  //  if(fleg=0){
      // return false;
  // }
  // else{
  //     return true;
  //  }


 }
 
