let todos = [];

function renderTodos(data = todos) {
    const listElement = document.getElementById('todo-list');
    listElement.innerHTML = '';

    data.forEach((todo) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span><strong>ID: ${todo.id.toString().slice(-4)}</strong> - ${todo.text}</span>
            <button class="btn-delete" onclick="deleteTodo(${todo.id})">Hapus</button>
        `;
        listElement.appendChild(li);
    });
}

function addTodo() {
    const input = document.getElementById('todo-input');
    if (input.value.trim() === '') return;

    const newTodo = {
        id: Date.now(),
        text: input.value
    };

    todos.push(newTodo);
    input.value = '';
    renderTodos();
}

function deleteTodo(id) {
    todos = todos.filter(item => item.id !== id);
    renderTodos();
}

function sortTasks(order) {
    const sorted = [...todos].sort((a, b) => {
        return order === 'asc' ? a.id - b.id : b.id - a.id;
    });
    renderTodos(sorted);
}