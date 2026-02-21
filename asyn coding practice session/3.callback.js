//Basic syntax of callback
//A callback function is a function passed into another function as an argument, which is then invoked inside the outer function to complete some kind of routine or action.
//callback is a function as its pass the argument to another function

// function createMessage(name){
//     const message = 'Hello ${name}';
//     return message;
// }

// function displayMessage(message){
//     console.log(message);
// }

// const message = createMessage('John');
// displayMessage(message);

// function createMessage(name){
//     setTimeout(() =>{
//         const message = 'Hello ${name}';
//         return message;
//     },1000)
// }

// function displayMessage(message){
//     console.log(message);
// }

// const message = createMessage('John');
// displayMessage(message);        //output is undefined

//using callback

function createMessage(name, callback){
    setTimeout(() =>{
        const message = `Hello ${name}`;// ` is a backtick(above of TAB in keyboard)
        callback(message);
    },1000);
}

function displayMessage(message){
    console.log(message);
}

createMessage('John',displayMessage); 



