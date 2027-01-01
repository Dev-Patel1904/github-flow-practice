console.log("GitHub Flow Practice Started!");

function addTask() {
   const input = document.getElementById('taskInput');

   if (input.value.trim() === '') {
      alert('Please enter a task');
      return;
   }

   const li = document.createElement('li');

   const taskText = document.createElement('span');
   taskText.textContent = input.value;

   li.appendChild(taskText);

   const deleteButton = document.createElement('button');

   deleteButton.textContent = 'Delete';

   deleteButton.onclick = function () {
      alert('Are you sure you want to delete this item?');
      li.remove();
      updateTaskCounter();
   };

   const editButton = document.createElement('button');

   editButton.textContent = 'Edit';

   editButton.onclick = function () {
      const currentTask = taskText.textContent;

      const updatedTask = prompt('Edit your task:', currentTask);

      if (updatedTask === null) {
         return;
      }

      if (updatedTask.trim() === '') {
         alert('Task cannot be empty');
         return;
      }

      taskText.textContent = updatedTask.trim();
   };

   li.appendChild(editButton);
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