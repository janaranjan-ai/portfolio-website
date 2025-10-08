const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function(e){ if(e.key === 'Enter') addTask(); });

function addTask(){
  const val = taskInput.value.trim();
  if(!val) return;
  const li = document.createElement("li");
  li.textContent = val;
  li.addEventListener("click", () => li.remove());
  taskList.appendChild(li);
  taskInput.value = "";
}
