

//callback hell (pymraid of doom)

/*function firstFunction(val){
    return val + 1;
}

function secondFunction(val){
    return val + 2;
}

function thirdFunction(val){
    return val + 3;
}

function doOperation(){
    let init = 0;
    let init1 = firstFunction(init);
    let init2 = secondFunction(init1);
    let init3 = thirdFunction(init2);
    console.log(`result ${init3}`);//not a single quotes its backtick((present in above of TAB in keyboard))
}

doOperation(); */

//Instead of above one we try another one with settimeout

/*function firstFunction(val){
    setTimeout(() =>{
        return val + 1;
    },1000)
    
}

function secondFunction(val){
    return val + 2;
}

function thirdFunction(val){
    return val + 3;
}

function doOperation(){
    let init = 0;
    let init1 = firstFunction(init);
    let init2 = secondFunction(init1);
    let init3 = thirdFunction(init2);
    //console.log(`restul ${init3}`);
    console.log(init3); //result is NaN() bcz js is not wait to set timer so displayed NaN . So use callback hell function
}

doOperation();*/


function firstFunction(val, callback){
    setTimeout(() =>{
        const result = val + 1;
        callback(result)
    }, 1000);    
}

function secondFunction(val, callback){
    const result1 = val + 2;
    callback(result1);
}

function thirdFunction(val,callback){
    const result2 = val + 3;
    callback(result2);
}


//pymraid of doom
function doOperation(){
    firstFunction(0, (result) =>{
        secondFunction(result, (result1) =>{
            thirdFunction(result1,(result2) =>{
                console.log(`result ${result2}`)                    
            })
        })
    })  
}

doOperation()

