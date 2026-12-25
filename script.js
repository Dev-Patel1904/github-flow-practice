console.log("GitHub Flow Practice Started!");

function addTask() {
   const input = document.getElementById('taskInput');

   if (input.value.trim() === '') {
      alert('Please enter a task');
      return;
   }

   const li = document.createElement('li');

   li.textContent = input.value;

   document.getElementById('taskList').appendChild(li);

   input.value = '';
}