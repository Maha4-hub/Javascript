


let cls = document.getElementsByClassName("pp")

// cls[0].style.color = "purple"
// cls[0].style.backgroundColor = "yellow"
// cls[0].style.fontSize = "30px"

// cls[1].style.color = "purple"
// cls[1].style.backgroundColor = "yellow"
// cls[1].style.fontSize = "30px"

//above code consists of repetition, we can use a loop to avoid it
for(let item of cls){
    item.style.color = "purple"
    item.style.backgroundColor = "yellow"
    item.style.fontSize = "30px"

}