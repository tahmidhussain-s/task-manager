const readline = require('readline');
const taskService = require('./taskService');
const { validateTask } = require('./utils');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

async function main() {
    while (true) {
        console.log("\n========= TASK MANAGER =========");
        console.log("1. Add Task");
        console.log("2. View Tasks");
        console.log("3. Search Task");
        console.log("4. Update Task Status");
        console.log("5. Delete Task");
        console.log("6. Exit");
        
        const choice = await question("Enter your choice: ");

        if (choice === '1') {
            const title = await question("Enter Title: ");
            const desc = await question("Enter Description: ");
            const prio = await question("Enter Priority (Low/Medium/High): ");
            const date = await question("Enter Due Date (YYYY-MM-DD): ");

            const error = validateTask(title, prio, date);
            if (error) {
                console.log("Error: " + error);
            } else {
                const result = taskService.addTask(title, desc, prio, date);
                if (result.success) {
                    console.log("Task added successfully!");
                } else {
                    console.log(result.message);
                }
            }

        } else if (choice === '2') {
            const allTasks = taskService.getAllTasks();
            const prios = ["High", "Medium", "Low"];
            
            prios.forEach(p => {
                console.log("\n" + p.toUpperCase() + " PRIORITY");
                let count = 1;
                allTasks.forEach(t => {
                    if (t.priority === p) {
                        console.log(`${count}. [${t.id}] ${t.title} | ${t.status} | Due: ${t.dueDate}`);
                        count++;
                    }
                });
            });

        } else if (choice === '3') {
            console.log("Search by: 1.Title, 2.Status, 3.Priority");
            const cat = await question("Choice: ");
            const term = await question("Enter search term: ");
            const found = taskService.search(term, cat);
            console.log("Results found: " + found.length);
            found.forEach(t => console.log(`[${t.id}] ${t.title} - ${t.status}`));

        } else if (choice === '4') {
            const id = await question("Enter Task ID: ");
            console.log("Statuses: 1.Pending, 2.In Progress, 3.Completed");
            const s = await question("Choice: ");
            const statusArr = ["Pending", "In Progress", "Completed"];
            const ok = taskService.updateStatus(id, statusArr[s-1]);
            if (ok) console.log("Status updated.");
            else console.log("Task not found.");

        } else if (choice === '5') {
            const id = await question("Enter Task ID: ");
            const confirm = await question("Are you sure? (y/n): ");
            if (confirm.toLowerCase() === 'y') {
                const ok = taskService.deleteTask(id);
                if (ok) console.log("Task deleted.");
                else console.log("Task not found.");
            }

        } else if (choice === '6') {
            console.log("Exiting...");
            rl.close();
            break;
        }
    }
}

main();