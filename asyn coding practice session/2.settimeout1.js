
console.log("Hello Javascript")  //first this one execute

setTimeout(() =>{
    console.log("Course from Internshala 2") //this one is 2 sec so 5th
},2000)

setTimeout(() =>{
    console.log("Course from Internshala 1") //this one is 1 sec so 4th 
},1000)

setTimeout(() =>{
    console.log("Course from Internshala 0") //compare to all timer this one 3rd
},0)


console.log("Learning Asynchronous Javascript") //2nd this one execute