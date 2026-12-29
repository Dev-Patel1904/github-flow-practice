console.log("GitHub Flow Practice Started!");

function addTask() {
   const input = document.getElementById('taskInput');

   if (input.value.trim() === '') {
      alert('Please enter a task');
      return;
   }

   const li = document.createElement('li');

   li.textContent = input.value;

   const deleteButton = document.createElement('button');

   deleteButton.textContent = 'Delete';

   deleteButton.onclick = function () {
      alert('Are you sure you want to delete this item?');
      li.remove();
      updateTaskCounter();
   };

   li.appendChild(deleteButton);

   document.getElementById('taskList').appendChild(li);

   input.value = '';
   updateTaskCounter();
}

function updateTaskCounter() {
   const taskList = document.querySelector("#taskList");
   const counter = document.querySelector("#taskCounter");

   if (taskList && counter) {
      counter.textContent = `Total Tasks: ${taskList.children.length}`;
   }
}