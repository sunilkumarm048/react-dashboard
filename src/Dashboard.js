import { useState } from "react";
import Todo from "./Todo";
import Calculator from "./Calculator";

function Dashboard() {
    const [page, setPage] = useState("");

    return (
        <div style={{ textAlign: "center", marginTop: "30px" }}>
            <h1>My Dashboard 🚀</h1>

            <button onClick={() => setPage("todo")}>Todo</button>
            <button onClick={() => setPage("calc")}>Calculator</button>

            <hr />

            {page === "todo" && <Todo />}
            {page === "calc" && <Calculator />}
        </div>
    );
}

export default Dashboard;