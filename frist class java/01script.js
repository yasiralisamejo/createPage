const menuIcon=document.querySelector(".menu-icon");
const ul=document.querySelector("nav ul");

menuIcon.onclick=function(){
    if(ul.classList.contains("active")){
        ul.classList.remove("active");
        menuIcon.innerHTML=`<i class="fa-solid fa-bars"></i>`;
    }else{
        ul.classList.add("active");
        menuIcon.innerHTML=`<i class="fa-solid fa-times"></i>`;

    }
}    
   

const images=document.querySelectorAll(".images");
const  anchorTage=document.querySelectorAll("ul li a");



anchorTage.forEach((anchor,i)=>{
    anchor.addEventListener("click",()=>{
        images.forEach(img=> img.classList.remove("active"));
        images[i].classList.add("active");
    })
});