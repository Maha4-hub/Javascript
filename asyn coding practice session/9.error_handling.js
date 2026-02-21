//how to use error handling in normal method and asyn and await 
//normal method of error handling
/*function fetchData(){
    fetch(`https://dummyjson.com/quotes/1`)
    .then(response => response.json())
    .then(result => console.log(response))
    .catch(err => console.log(error));
}

fetchData();/*

//async method error handling is try and catch whatever we typed do inside of try
/*async function fetchDataResponse(){
    try{
        const response = await fetch(`https://dummyjson.com/quotes/1`)//correct way
        const result = await response.json()
        console.log(result)
    }catch(error){
        console.log(error);
    }   
}
fetchDataResponse();*/

async function fetchDataResponse(){
    try{
        const response = await fetch(`https://dummyjson.coms/quotes/1`)//having error check error is displaying
        const result = await response.json()
        console.log(result)
    }catch(error){
        console.log(error);
    }   
}
fetchDataResponse();