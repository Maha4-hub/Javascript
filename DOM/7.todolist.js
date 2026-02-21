const textArea = document.querySelector(".textarea");
const button = document.querySelector('.buttoninput');

const todoList =document.getElementById("todolist");

button.addEventListener("click",addToDoListItem);

function addToDoListItem(){
    console.log("Button clicked");
    console.log(textArea.value);
        
    const toDoDiv = document.createElement("div");
    toDoDiv.classList.add("itemall");

    const item =document.createElement("p");
    item.innerHTML = textArea.value;
    item.classList.add("item");
    toDoDiv.appendChild(item);

    if (textArea.value == '') return;

    const deleteButton = document.createElement("button");

    deleteButton.innerHTML = '<i class="fa-solid fa-trash"></i>';

    deleteButton.classList.add("trash-button"); 
     
    toDoDiv.appendChild(deleteButton);

    console.log(toDoDiv); 

    todoList.appendChild(toDoDiv);

    console.log(todoList);

    textArea.value = '';

   }
   
    todoList.addEventListener('click',deleteitem);

    function deleteitem(e) {
        const item = e.target;
        console.log(item);
        
            if (item.classList[0] == "trash-button")  {
                const parent = item.parentNode;
                parent.remove();
            }
    }
       

    
        // const item = e.target.parentElement;
        // item.remove();


            /*e->event*/
        //     function deleteItem(e){
        //        
        //     }

       



