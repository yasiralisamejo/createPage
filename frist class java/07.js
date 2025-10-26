// object in javascript
const student={
    student:123487654,
    student:"ahmed",
    studentAge:20,
    studentNumber:47697020910707,
    hobbies:[],
    address:{},
    print:function(){
        document.write(`<h1> Hello ${this.student}</h1>`);
    }

};
// console.log(student)
student.print()