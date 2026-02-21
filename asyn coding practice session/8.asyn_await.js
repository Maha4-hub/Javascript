//both are same output but coding is different and first one is older version second one is newer and asynchronous method so use async and await

function fetchData(){
    fetch("https://dummyjson.com/quotes/1")
    .then(response => response.json())
    .then(result => console.log(result))
}

fetchData()

//same method but using Asyn and Await

async function fetchDataResult(){ //This is the async method so use before function async
    const response = await fetch("https://dummyjson.com/quotes/1")//before fetch we have to use await keyword store const response
    const result = await response.json()  //to resolve response is converted into json
    console.log(result);
}
fetchDataResult()