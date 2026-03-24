import { useState } from "react";

function Todo() {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);

    const addTask = () => {
        if (task.trim() === "") return;
        setTasks([...tasks, task]);
        setTask("");
    };

    const deleteTask = (index) => {
        const newTasks = tasks.filter((_, i) => i !== index);
        setTasks(newTasks);
    };

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>Todo App 📝</h1>

            <input
                type="text"
                placeholder="Enter task"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                style={{ padding: "10px", width: "200px" }}
            />

            <button onClick={addTask} style={{ marginLeft: "10px" }}>
                Add
            </button>

            <ul style={{ listStyle: "none", padding: 0 }}>
                {tasks.map((t, index) => (
                    <li key={index} style={{ marginTop: "10px" }}>
                        {t}
                        <button
                            onClick={() => deleteTask(index)}
                            style={{ marginLeft: "10px" }}
                        >
                            ❌
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Todo;