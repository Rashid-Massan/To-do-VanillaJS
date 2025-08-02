// opening add task section->
document.getElementById('task-input').addEventListener('keydown',(evet)=>{
    if(evet.key== "Enter"){
        saveTasks();
    }
});


document.querySelector('.task-section-1 button').addEventListener('click',()=>{
    document.querySelector('.add-task-container').style.display='block';
});

document.querySelector('.close-btn-div p').addEventListener('click',()=>{
    document.querySelector('.add-task-container').style.display='none';
    
})

// <----

let tasks=[];
loadTasks();

document.querySelector('.input-and-btn-div button').addEventListener('click',saveTasks);
function saveTasks(){
    let inputValue= document.getElementById('task-input').value;
    if(inputValue){
        tasks.push({text: inputValue, completed: false});
        updateList();
        console.log(tasks);
    } else{
        alert('please enter a task');
    }
    document.getElementById('task-input').value="";
};
function deleteBtn(index){
    tasks.splice(index,1);
    updateList();
    uploadTasks();
}
function editBtn(index){
    document.querySelector('.add-task-container').style.display='block';
    document.getElementById('task-input').value=tasks[index].text;
    deleteBtn(index);
}
function finishBtn(index){
    tasks[index].completed = !tasks[index].completed;
    progressBar();
    updateList();
};
function progressBar(){
    let completedTask= tasks.filter(task=> task.completed === true).length;  
    let progressPer= (completedTask/tasks.length)*100;
    document.querySelector('.progressBar').style.width= `${progressPer}%`
    console.log(progressPer)
    document.querySelector('.progressBar').innerHTML=`<p>${Math.round(progressPer)}%</p>`;

};
function updateList(){
    document.getElementById('ul').innerHTML='';
    tasks.forEach((task, index)=>{
        let createdLi= document.createElement('li');
        createdLi.innerHTML=`
        <p class="txt-${task.completed?'task':''}">${task.text}</p>
        <div class="buttons-div">
        <button class="finish-btn" onClick="finishBtn(${index})" ${task.completed?'id="finish-btn-id"':''}>finish${task.completed?'ed':''}</button>
        <button class="edit-btn" onClick="editBtn(${index})">Edit</button>
        <button class="delete-btn" onClick="deleteBtn(${index})">delete</button></div>
        `;
        document.getElementById('ul').appendChild(createdLi);
        progressBar();
        uploadTasks();
    })   
}
function uploadTasks(){
    localStorage.setItem('tasks',JSON.stringify(tasks));
}
function loadTasks(){
    let loadedList= JSON.parse(localStorage.getItem('tasks'));
    if(loadedList){
        console.log("h")
        loadedList.forEach((task)=>tasks.push(task));
        updateList();
    } else{

    }
}

