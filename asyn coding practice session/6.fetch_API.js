//API is a client request server after responsing to client 

const promises = fetch("https://dummyjson.com/products");
console.log(promises); //upto this output is promise {<pending>}

//promises.then(response => console.log(response))//display the output of something but not accurate of that dummyjson so we have to convert promises to json
promises.then(response => response.json()).then(result => console.log(result));//generate dummyjson product exactly
promises.catch(err => console.log(err));
console.log("started request")