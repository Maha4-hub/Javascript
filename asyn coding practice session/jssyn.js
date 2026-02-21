/*function mulBy2(arr){
    return arr.map(num=>num*2)
}
console.log(mulBy2([1,2,3,4,5]))
//let op = mulBy2[1,2,3,4,5]
//console.log(op)*/

/*//This is expression method,
function mulBy2(arr){
    return arr.map(num=>{
        num*2}) 
} 
console.log(mulBy2([1,2,3,4,5]))// output is undefined,.... that is we don't have mentioned explicity in the return*/

/*//mention explicity return
function mulBy2(arr){
    return arr.map(num=>{
        return num*2}) 
} 
console.log(mulBy2([1,2,3,4,5]))*/

/*//Using filter
function getEven(arr){
    return arr.filter(num => num %2 == 0)
}
console.log(getEven([1,2,3,4,5,6,7,8]))*/

// //using reduce with 0 initialization
// function getsum(arr){
//     return arr.reduce((acc,cur)=>acc+cur,0)
// }
// console.log(getsum([1,2,3,4,5]))


// //using reduce with 10 initialization
// function getsum(arr){
//     return arr.reduce((acc,cur)=>acc+cur,10)
// }
// console.log(getsum([1,2,3,4,5]))

// //using reduce without initialization,expression mtd, explicity return
// function getsum(arr){
//     return arr.reduce((acc,cur)=>{
//         return acc+cur})
// }
// console.log(getsum([1,2,3,4,5]))

let arr = [1,2,3,4,5]
//op =12

