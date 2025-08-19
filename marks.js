
/*
let marks=prompt("Enter your mark")
if(marks>=25){
    console.log("Congrates, You got A grade")
}
else if(marks>=18){
    console.log("Good, You got B grade")
}
else{
    console.log("You got C grade")
}*/

let marks=prompt("Enter your mark")
if((marks>=19) && (marks<=25)){
    console.log("Congrates, You got A grade")
}
else if((marks>=18) || (marks<=10)){
    console.log("Good, You got B grade" )
}
else{
    console.log("You got C grade")
}