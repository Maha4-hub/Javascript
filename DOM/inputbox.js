
// document.querySelector("#i").addEventListener("input",(event)=>
//     console.log(event.target.value)
// )

// let h1 = document.querySelector("h1")
// document.querySelector("#i").addEventListener("input",(event)=>{
// h1.innerText = event.target.value
// console.log(event)
// console.log(event.key)
// console.log(event.target.value)
// console.log(event.which)
// })

let  h1 = document.querySelector("h1")

document.querySelector("#i").addEventListener("keydown",(e) => {
    if(e.key == 'Enter'){
        console.log(e.target.value)
    }

})



