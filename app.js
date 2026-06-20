//Task Manager
const form = document.getElementById('task-form');
const titleInput = document.getElementById('title-input');
const categoryInput = document.getElementById('category-input');
const taskList = document.getElementById('task-list');
const searchInput = document.getElementById('search-input');
const filterInput = document.getElementById('filter-input');
const clearBtn = document.getElementById('clear-btn');
const pendingCount = document.getElementById('pending-count');
const completedCount = document.getElementById('completed-count');
const totalCount = document.getElementById('total-count');
 
let tasks = [];
let idCounter = 1;
 
function updateStats() {
  let pending = tasks.filter(t => t.status === 'pending').length;
  let done = tasks.filter(t => t.status === 'done').length;
  pendingCount.textContent = pending;
  completedCount.textContent = done;
  totalCount.textContent = tasks.length;
}
 
function buildTaskElement(task) {
  let div = document.createElement('div');
  div.className = 'task';
  div.setAttribute('data-id', task.id);
  div.setAttribute('data-status', task.status);
  div.setAttribute('data-category', task.category);
  if (task.status === 'done') div.classList.add('done');
 
  let info = document.createElement('div');
  info.className = 'task-info';
 
  let titleSpan = document.createElement('span');
  titleSpan.className = 'title';
  titleSpan.appendChild(document.createTextNode(task.title));
 
  let tag = document.createElement('span');
  tag.className = 'category-tag';
  tag.appendChild(document.createTextNode(task.category));
 
  info.appendChild(titleSpan);
  info.appendChild(tag);
 
  let actions = document.createElement('div');
  actions.className = 'task-actions';
  actions.innerHTML = `
    <button data-action="edit">Edit</button>
    <button data-action="complete">Done</button>
    <button class="secondary" data-action="delete">Delete</button>
  `;
 
  div.appendChild(info);
  div.appendChild(actions);
  return div;
}
 
function renderTasks() {
  let query = searchInput.value.trim().toLowerCase();
  let category = filterInput.value;
 
  let visible = tasks.filter(t => {
    let matchesText = t.title.toLowerCase().includes(query);
    let matchesCategory = category === 'all' || t.category === category;
    return matchesText && matchesCategory;
  });
 
  // build new content in a fragment, then swap it in once
  let fragment = document.createDocumentFragment();
 
  if (visible.length === 0) {
    let msg = document.createElement('div');
    msg.className = 'empty-msg';
    msg.appendChild(document.createTextNode('No tasks to show.'));
    fragment.appendChild(msg);
  } else {
    visible.forEach(t => fragment.appendChild(buildTaskElement(t)));
  }
 
  taskList.innerHTML = '';
  taskList.appendChild(fragment);
  updateStats();
}
 
// Add task
form.addEventListener('submit', function (e) {
  e.preventDefault();
  let title = titleInput.value.trim();
  if (title === '') return;
 
  tasks.push({
    id: idCounter++,
    title: title,
    category: categoryInput.value,
    status: 'pending'
  });
 
  renderTasks();
  titleInput.value = '';
  titleInput.focus();
});
 
// Event delegation for edit / complete / delete
taskList.addEventListener('click', function (e) {
  let actionBtn = e.target.closest('[data-action]');
  if (!actionBtn) return;
 
  let taskEl = actionBtn.closest('.task');
  let id = Number(taskEl.getAttribute('data-id'));
  let task = tasks.find(t => t.id === id);
  let action = actionBtn.getAttribute('data-action');
 
  if (action === 'complete') {
    task.status = task.status === 'done' ? 'pending' : 'done';
    renderTasks();
  }
 
  if (action === 'delete') {
    taskEl.remove();
    tasks = tasks.filter(t => t.id !== id);
    updateStats();
    if (tasks.length === 0) renderTasks();
  }
 
  if (action === 'edit') {
    let newTitle = prompt('Edit task:', task.title);
    if (newTitle !== null && newTitle.trim() !== '') {
      task.title = newTitle.trim();
      renderTasks();
    }
  }
});
 
searchInput.addEventListener('input', renderTasks);
filterInput.addEventListener('change', renderTasks);
 
clearBtn.addEventListener('click', function () {
  if (tasks.length === 0) return;
  if (confirm('Delete all tasks?')) {
    tasks = [];
    renderTasks();
  }
});
 
// 2. ATTRIBUTE VS PROPERTY DEMO
const propInput = document.getElementById('prop-input');
const propOutput = document.getElementById('prop-output');
const attrInput = document.getElementById('attr-input');
const attrOutput = document.getElementById('attr-output');
const syncBtn = document.getElementById('sync-btn');
 
propInput.addEventListener('input', function () {
  propOutput.textContent = propInput.value; // live property
});
 
syncBtn.addEventListener('click', function () {
  attrInput.setAttribute('value', propInput.value); // write attribute
  attrOutput.textContent = attrInput.getAttribute('value'); // read attribute
});
 
// 3. EVENT PROPAGATION DEMO
const grandparent = document.getElementById('grandparent');
const parent = document.getElementById('parent');
const childBtn = document.getElementById('child-btn');
const log = document.getElementById('log');
const modeBtn = document.getElementById('mode-btn');
const clearLogBtn = document.getElementById('clear-log-btn');
 
let mode = 'bubble';
let logLines = [];
 
function addLog(text) {
  logLines.push(text);
  log.textContent = logLines.join('\n');
  console.log(text);
}
 
grandparent.addEventListener('click', () => { if (mode === 'bubble') addLog('Grandparent (bubbling)'); }, false);
parent.addEventListener('click', () => { if (mode === 'bubble') addLog('Parent (bubbling)'); }, false);
childBtn.addEventListener('click', () => { if (mode === 'bubble') addLog('Child (bubbling)'); }, false);
 
grandparent.addEventListener('click', () => { if (mode === 'capture') addLog('Grandparent (capturing)'); }, true);
parent.addEventListener('click', () => { if (mode === 'capture') addLog('Parent (capturing)'); }, true);
childBtn.addEventListener('click', () => { if (mode === 'capture') addLog('Child (capturing)'); }, true);
 
modeBtn.addEventListener('click', function () {
  mode = mode === 'bubble' ? 'capture' : 'bubble';
  modeBtn.textContent = 'Mode: ' + (mode === 'bubble' ? 'Bubbling' : 'Capturing');
});
 
clearLogBtn.addEventListener('click', function () {
  logLines = [];
  log.textContent = 'Click the button above to see the event order...';
});
 

   //THEME TOGGLE

const themeBtn = document.getElementById('theme-btn');
const body = document.body;
 
themeBtn.addEventListener('click', function () {
  let current = body.dataset.theme;
  let next = current === 'light' ? 'dark' : 'light';
  body.setAttribute('data-theme', next);
});
 
/* init */
renderTasks();