//asynchronous programming connection between the producing and consuming code 
//producing the result -- promise
//consuming promise --waiting the result

const promise = new Promise(function(resolve, reject){
    //some code taking time
    let promiseresult;
        setTimeout(() =>{
            promiseresult = false;//if true means successful
                                // if false means rejected
            if(promiseresult){
                resolve("Successful😍")
            }
            else{
                reject("Rejected😞")
            }
        },1000)
        console.log("Hi, I will tell process is successfull or Rejected")
})

promise.then(result => console.log(result))//if successfull
promise.catch(err => console.log(err))//if rejected
/*three states
1.Pending
2.Fulfilled
3.Rejected
*/