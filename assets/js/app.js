const cl=console.log;

const todocontainer=document.getElementById('todocontainer');
const todoItem=document.getElementById('todoItem');
const todoform=document.getElementById('todoform');
const subbtn=document.getElementById('subbtn');
const updbtn=document.getElementById('updbtn');



let arr;
if(localStorage.getItem('arr')){
    arr=JSON.parse(localStorage.getItem('arr'))
}else{
    arr=[];
}

function snackebar(msg, icon) {
    Swal.fire({
        text: msg,
        icon: icon,
        timer: 3000
    });
}

function createList(arr){
    let result=`<ul class="list-group">`

    arr.forEach(c=>{
        result+=` <li id="${c.todoId}"class="list-group-item d-flex justify-content-between align-items-center">
                            <strong>${c.todoItem}</strong>
                            <div>
                            <i class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                            <i class="fa-solid fa-trash text-danger fa-2x"></i>
                            </div>
                        </li>`
    });
    result+=`</ul>`;
    todocontainer.innerHTML=result;
}

//add
function onaddbtn(eve){
    eve.preventDefault();

    let obj={
        todoItem:todoItem.value,
        todoId:Date.now().toString()
    }
      todoform.reset()
      arr.unshift(obj);
    let li=document.createElement('li');
    li.id=obj.todoId;
    li.className=`list-group-item d-flex justify-content-between align-items-center`
    li.innerHTML=`<strong>${obj.todoItem}</strong>
                            <div>
                            <i onClick="onEditbtn(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                            <i onClick="onRemovebtn(this)" class="fa-solid fa-trash text-danger fa-2x"></i>
                            </div>`

    let ul=document.querySelector('#todocontainer ul');
    ul.prepend(li); 
    snackebar(`the todoItem ${obj.todoItem} is added successfully !!!`, 'success')                       
}

//remove
function onRemovebtn(eve) {
    let REMOVE_ID = eve.closest('li').id;
    let getconform = confirm('are you sure do you want to delete this item');
    if (getconform) {
        let getIndex = arr.findIndex(c => c.todoId === REMOVE_ID);
        let todo =arr.splice(getIndex, 1);
        localStorage.setItem('arr', JSON.stringify(arr));
        eve.closest('li').remove()
         snackebar(`the todoItem ${todo[0].todoItem} is remove successfully !!!`, 'error')
    }

}

//edit
let EDIT_ID;
function onEditbtn(eve){
     EDIT_ID=eve.closest('li').id;
     localStorage.setItem('EDIT_ID',JSON.stringify(EDIT_ID));

     let EDIT_OBJ=arr.find(c=>c.todoId===EDIT_ID);
     todoItem.value=EDIT_OBJ.todoItem;
     subbtn.classList.add('d-none');
     updbtn.classList.remove('d-none');
}

//update
function onupdbtn(eve){
    let UPD_ID=JSON.parse(localStorage.getItem('EDIT_ID'));
    localStorage.removeItem('EDIT_ID');
    let UPD_OBJ={
        todoItem:todoItem.value,
        todoId:UPD_ID
    }

    todoform.reset();

    let getIndex=arr.findIndex(c=>c.todoId===EDIT_ID);
    arr[getIndex]=UPD_OBJ;
    localStorage.setItem('EDIT_ID',JSON.stringify(EDIT_ID));
    updbtn.classList.add('d-none');
    subbtn.classList.remove('d-none');

    let li=document.getElementById(EDIT_ID).firstElementChild;
    li.innerText=UPD_OBJ.todoItem;
    snackebar(`the todoItem ${UPD_OBJ.todoItem} is updated successfully !!!`, 'success')

}


createList(arr);

todoform.addEventListener('submit',onaddbtn);
updbtn.addEventListener('click',onupdbtn);
