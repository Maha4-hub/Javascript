// way of writting code red,green,blue in js is same but way of writting approach is different
document.getElementById("red").addEventListener("click",changered);

function changered(){
   document.body.style.backgroundColor = "red";
}


document.getElementById("green").addEventListener("click",()=>{

   document.querySelector("body").style.backgroundColor = "green";
})


document.getElementById("blue").addEventListener("click",changeblue);

function changeblue(){
   document.querySelector("body").style.backgroundColor = "blue";
}
