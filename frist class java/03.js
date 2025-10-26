// const percentage=("Enter Your percentage");
// const convertToNumber=parseIn(percentage)

const percentage=parseInt(prompt("Enter Your Percentage"))


if (percentage >=80 && percentage >=100){
    document.write("<h1>A1 Grade </h1>");
}
else if(percentage >=70 && percentage< 80){
    document.write("<h1>A Grage </h1>")
}
else if(percentage >= 60 && percentage < 70){
    document.write("<h1> B Grade</h1>")
}
else if(percentage >=50 && percentage < 60){
    document.write("<h1> C Grade </h1>")
}
else if(percentage >= 40 && percentage< 50){
    document.write("<h1> D Grade </h1>")
}
else if(percentage >=40 && percentage <0 ){
    document.write("<h1> YOUr fail </h1>")
}
else document.write("<h1> Pleas Enter Your Percentage!! </h1>")

