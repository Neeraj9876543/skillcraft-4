document.getElementById('task-form').addEventListener('submit', function (e) {
  e.preventDefault();

  const taskInput = document.getElementById('task-input');
  const taskTime = document.getElementById('task-time');
  const taskList = document.getElementById('task-list');

  const taskText = taskInput.value.trim();
  const taskDateTime = taskTime.value;

  if (!taskText || !taskDateTime) return;

  const li = document.createElement('li');
  li.className = 'task-item';
  li.innerHTML = `
    <span>
      <strong>${taskText}</strong><br>
      <small>${new Date(taskDateTime).toLocaleString()}</small>
    </span>
    <span class="task-controls">
      <button onclick="toggleComplete(this)">✔</button>
      <button onclick="editTask(this)">✏️</button>
      <button onclick="deleteTask(this)">🗑</button>
    </span>
  `;

  taskList.appendChild(li);

  taskInput.value = '';
  taskTime.value = '';
});

function toggleComplete(btn) {
  const li = btn.closest('li');
  li.classList.toggle('completed');
}

function deleteTask(btn) {
  const li = btn.closest('li');
  li.remove();
}

function editTask(btn) {
  const li = btn.closest('li');
  const span = li.querySelector('span');
  const taskText = prompt('Edit your task:', span.textContent.trim().split('\n')[0]);
  if (taskText) {
    const taskDate = prompt('Edit date and time:', new Date().toISOString().slice(0,16));
    if (taskDate) {
      span.innerHTML = `<strong>${taskText}</strong><br><small>${new Date(taskDate).toLocaleString()}</small>`;
    }
  }
}
