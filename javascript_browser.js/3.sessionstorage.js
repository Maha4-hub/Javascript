/*sessionStorage.clear();
sessionStorage.setItem("color","red")
sessionStorage.setItem("session","true")
const student_name = sessionStorage.getItem("student_name")
console.log(student_name);*/


const field = document.getElementById("textfield");
console.log(field.value);

field.addEventListener("change",function(){
    sessionStorage.setItem("field",field.value);
})