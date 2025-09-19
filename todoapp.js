
    function addTask() {
      const taskInput = document.getElementById("task");
      const taskValue = taskInput.value.trim();
      if (taskValue === "") return;

      const li = document.createElement("li");
      li.innerHTML = `
        <span onclick="toggleComplete(this)">${taskValue}</span>
        <div class="actions">
          <button class="edit" onclick="editTask(this)">Edit</button>
          <button class="delete" onclick="deleteTask(this)">Delete</button>
        </div>
      `;

      document.getElementById("taskList").appendChild(li);
      taskInput.value = "";
    }

    function toggleComplete(task) {
      task.classList.toggle("completed");
    }

    function deleteTask(button) {
      button.parentElement.parentElement.remove();
    }

    function editTask(button) {
      const taskSpan = button.parentElement.previousElementSibling;
      const newTask = prompt("Edit your task:", taskSpan.innerText);
      if (newTask !== null && newTask.trim() !== "") {
        taskSpan.innerText = newTask;
      }
    }
