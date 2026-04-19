const fs = require('fs');

const readTasks = () => {
    try {
        if (fs.existsSync('tasks.json')) {
            const data = fs.readFileSync('tasks.json', 'utf8');
            return JSON.parse(data);
        } else {
            return []; // File doesn't exist, return empty array
        }
    } catch (err) {
        return [];
    }
};

const saveTasks = (tasks) => {
    const data = JSON.stringify(tasks, null, 2);
    fs.writeFileSync('tasks.json', data);
};

module.exports = { readTasks, saveTasks };