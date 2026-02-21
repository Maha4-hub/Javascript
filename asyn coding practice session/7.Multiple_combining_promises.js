/*https://dummyjson.com/comments

https://dummyjson.com/quotes

https://dummyjson.com/todos*/


/*const firstobject = fetch("https://dummyjson.com/comments/1")
                        .then(responses => responses.json())

const secondobject = fetch("https://dummyjson.com/quotes/1")
                        .then(response =>response.json())

const thirdobject = fetch("https://dummyjson.com/todos/1")
                        .then(response => response.json())

Promise.all([firstobject, secondobject, thirdobject]) //if all promises are correct then execute this one(.then) or otherwise run .catch
        .then(responses => {
            for (const response of responses){
                console.log(response)
            }
        })
        .catch(err => console.log(`Failed to fetch ${err}`))*/


/*const firstobject = fetch("https://dummyjson.com/comments/1")
                        .then(responses => responses.json())

const secondobject = fetch("https://dummyjson.com/quotes/1")
                        .then(response =>response.json())

const thirdobject = fetch("https://dummyjson.coms/todos/1") //wrong website so output is Failed to fetch TypeError: fetch failed
                        .then(response => response.json())

Promise.all([firstobject, secondobject, thirdobject]) //if all promises are correct then execute this one(.then) or otherwise run .catch
        .then(responses => {
            for (const response of responses){
                console.log(response)
            }
        })
        .catch(err => console.log(`Failed to fetch ${err}`))*/

const firstobject = fetch("https://dummyjson.com/comments/1")
                        .then(response => response.json())

const secondobject = fetch('https://dummyjson.com/quotes/1')
                        .then(response =>response.json())

const thirdobject = fetch("https://dummyjson.com/todos/1")
                        .then(response => response.json())

Promise.any([firstobject, secondobject, thirdobject]) // if three is correct then display any output
        .then(response => {
                console.log(response)
        }).catch(err => console.log(`failed to fetch ${err}`))