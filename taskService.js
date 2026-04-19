const fileHandler = require('./fileHandler');

let tasks = fileHandler.readTasks();

const addTask = (title, desc, priority, date) => {
    // 1. Check for duplicates (manual loop style)
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].title.toLowerCase() === title.toLowerCase() && tasks[i].dueDate === date) {
            return { success: false, message: "Error: Task with same title and due date already exists." };
        }
    }

    // 2. Generate ID (simple counter logic)
    let newId = 101;
    if (tasks.length > 0) {
        newId = tasks[tasks.length - 1].id + 1;
    }

    const newTask = {
        id: newId,
        title: title,
        description: desc,
        priority: priority,
        dueDate: date,
        status: "Pending"
    };

    tasks.push(newTask);
    fileHandler.saveTasks(tasks);
    return { success: true, task: newTask };
};

const getAllTasks = () => {
    return tasks;
};

const deleteTask = (id) => {
    const idNum = parseInt(id);
    const index = tasks.findIndex(t => t.id === idNum);
    
    if (index !== -1) {
        tasks.splice(index, 1); // remove from array
        fileHandler.saveTasks(tasks);
        return true;
    }
    return false;
};

const updateStatus = (id, status) => {
    const idNum = parseInt(id);
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id === idNum) {
            tasks[i].status = status;
            fileHandler.saveTasks(tasks);
            return true;
        }
    }
    return false;
};

// Simple search logic
const search = (query, category) => {
    const results = [];
    const q = query.toLowerCase();

    for (let i = 0; i < tasks.length; i++) {
        let match = false;
        if (category === '1' && tasks[i].title.toLowerCase().includes(q)) match = true;
        if (category === '2' && tasks[i].status.toLowerCase().includes(q)) match = true;
        if (category === '3' && tasks[i].priority.toLowerCase().includes(q)) match = true;

        if (match) results.push(tasks[i]);
    }
    return results;
};

module.exports = { addTask, getAllTasks, deleteTask, updateStatus, search };