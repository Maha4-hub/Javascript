// Method 1: using createElement, innerText, append, appendchild


// let h1 = document.createElement("h1");
// h1.innerText = "This is heading-1"
// console.log(h1);

// let div = document.createElement("div");
// div.appendChild(h1);
// console.log(div);

let sect = document.createElement("section");
let div = document.createElement("div");
let h1 = document.createElement("h1");
h1.innerHTML = "welcome to learn method of createElement and innerText";
let text = document.createElement("p");
text.innerText = "And also learn append means multiple elements to add appendchild means only single element"
div.append(h1,text);
sect.appendChild(div);
console.log(div);
console.log(sect);

//when we use remove -> removing the entire section
//when we use removeChild -> removing the that particular child not fully
// div.removeChild(text)

// console.log(div)

sect.remove()
console.log(sect)


