    let tasks = JSON.parse(localStorage.getItem('kanbanTasks')) || [];

        const columns = ['todo', 'inProgress', 'done'];

        function addTask() {
            const title = document.getElementById('taskTitle').value;
            const date = document.getElementById('taskDate').value;
            const assignee = document.getElementById('taskAssignee').value;
            const description = document.getElementById('taskDescription').value;

            if (!title || !date) return;

            const task = {
                id: Date.now(),
                title: title,
                date: date,
                assignee: assignee,
                description: description,
                comments: [],
                column: 'todo'
            };

            tasks.push(task);
            saveTasks();
            renderTasks();
            clearForm();
        }

        function clearForm() {
            document.getElementById('taskTitle').value = '';
            document.getElementById('taskDate').value = '';
            document.getElementById('taskAssignee').value = '';
            document.getElementById('taskDescription').value = '';
        }

        function renderTasks() {
            columns.forEach(col => {
                const column = document.getElementById(col);
                column.innerHTML = `<h2>${col === 'todo' ? 'Por Hacer' : col === 'inProgress' ? 'En Progreso' : 'Hecho'}</h2>`;
                tasks.filter(task => task.column === col).forEach(task => {
                    const taskElement = createTaskElement(task);
                    column.appendChild(taskElement);
                });
            });
        }

        function createTaskElement(task) {
            const taskDiv = document.createElement('div');
            taskDiv.className = 'task';
            taskDiv.draggable = true;
            taskDiv.ondragstart = (e) => drag(e, task.id);
            taskDiv.innerHTML = `
                <strong>${task.title}</strong>
                <div class="task-details">
                    <p>Fecha: ${task.date}</p>
                    ${task.assignee ? `<p>Asignado a: ${task.assignee}</p>` : ''}
                    ${task.description ? `<p>${task.description}</p>` : ''}
    
                </div>
                <div class="comments">
                    <h4>Comentarios:</h4>
                    ${task.comments.map(comment => `<div class="comment">${comment}</div>`).join(``)}
                    <input type="text" class="add-comment" placeholder="Agregar comentario..." onkeypress="addComment(event, ${task.id})">
                    <button onclick="addComment(null, ${task.id})">Agregar</button>
                </div>
            `;
            return taskDiv;
        }