const img = [
    "https://www.shutterstock.com/discover/free-nature-images",
    "https://www.gettyimages.in/photos/human-eye",
    "https://airbrush.com/image-enhancer",
    "https://blog.adobe.com/en/publish/2024/10/14/photoshop-delivers-powerful-innovation-for-image-editing-ideation-3d-design-more",
    "https://www.w3schools.com/w3css/w3css_images.asp",
    "https://jooinn.com/natural-beauty-4.html"
]

let i = 0
/*setInterval(()=>{*/
let idd = setInterval(()=>{/*if timer will stop that time give idd otherwise above line is ok*/
 document.getElementsByTagName("img")[0].setAttribute("src",img[i])
 i++

 if(i==img.length){
    i=0
 }
},2000)

/*if timer will stop after certain time*/

setTimeout(()=>{
    clearInterval()
},1000)
