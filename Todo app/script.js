const input = document.getElementById('todoInput');
const list = document.getElementById('todoList');
const countSpan = document.getElementById('count');
const themeBtn = document.getElementById('themeToggle');

function addTodo() {
  if (input.value.trim() === '') return;
  
  const li = document.createElement('li');
  li.innerHTML = `
    <input type="checkbox" onchange="toggle(this)">
    <span>${input.value}</span>
    <button class="delete-btn" onclick="this.parentElement.remove(); updateCount()">Delete</button>
  `;
  list.appendChild(li);
  input.value = '';
  updateCount();
}

function toggle(checkbox) {
  checkbox.parentElement.classList.toggle('completed');
  updateCount();
}

function clearCompleted() {
  document.querySelectorAll('.completed').forEach(item => item.remove());
  updateCount();
}

function updateCount() {
  const remaining = document.querySelectorAll('#todoList li:not(.completed)').length;
  countSpan.textContent = `${remaining} item${remaining !== 1 ? 's' : ''} left`;
}

// Enter key & theme toggle
input.addEventListener('keypress', e => e.key === 'Enter' && addTodo());
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeBtn.innerHTML = document.body.classList.contains('dark') 
    ? '<i class="fas fa-sun"></i>' 
    : '<i class="fas fa-moon"></i>';
});