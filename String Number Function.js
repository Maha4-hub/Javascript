let str='hello world'
let str2="      hello javascript"
let str3=`HELLO GOODMORNING`
 
console.log(str.toUpperCase())
console.log(str3.toLowerCase())
console.log(str2.trim())
console.log(str3.slice(-5,-1))
console.log(str.substring(2,4))
console.log(str3.concat(" how are you?"))
console.log(str3.charAt(12))

console.log(str3.replace("HELLO","hi"))
console.log(`"${str}" "${str2}" "${str3}"`) //using template literals for string interpolation
console.log(str3.split(" ")) //splitting string into array
console.log(str3.indexOf("GOOD")) //finding index of substring
console.log(str3.lastIndexOf("O")) //finding last index of substring
console.log(str3.includes("MORNING")) //checking if substring exists
console.log(str3.startsWith("HELLO")) //checking if string starts with substring
console.log(str3.endsWith("you?")) //checking if string ends with substring