import { useState, useEffect } from "react";

const TodoApp = () => {
    const [todos, setTodos] = useState([]);
    const [text, setText] = useState("");
    const [filter, setFilter] = useState("all");

    // lifecycle: load từ localStorage
    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem("todos")) || [];
        setTodos(saved);
    }, []);

    // lifecycle: lưu mỗi khi todos thay đổi
    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    const addTodo = () => {
        if (!text.trim()) return;

        const newTodo = {
            id: Date.now(),
            text,
            done: false
        };

        setTodos((prev) => [...prev, newTodo]);
        setText("");
    };

    const toggleTodo = (id) => {
        setTodos((prev) =>
            prev.map((todo) =>
                todo.id === id
                    ? { ...todo, done: !todo.done }
                    : todo
            )
        );
    };

    const deleteTodo = (id) => {
        setTodos((prev) =>
            prev.filter((todo) => todo.id !== id)
        );
    };

    const filteredTodos = todos.filter((todo) => {
        if (filter === "active") return !todo.done;
        if (filter === "done") return todo.done;
        return true;
    });

    const remaining = todos.filter((t) => !t.done).length;

    return (
        <>
            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Nhập công việc..."
            />
            <button onClick={addTodo}>Thêm</button>

            <div>
                <button onClick={() => setFilter("all")}>Tất cả</button>
                <button onClick={() => setFilter("active")}>Đang làm</button>
                <button onClick={() => setFilter("done")}>Hoàn thành</button>
            </div>

            <ul>
                {filteredTodos.map((todo) => (
                    <li key={todo.id}>
                        <span
                            onClick={() => toggleTodo(todo.id)}
                            style={{
                                textDecoration: todo.done ? "line-through" : "none",
                                cursor: "pointer"
                            }}
                        >
                            {todo.text}
                        </span>

                        <button onClick={() => deleteTodo(todo.id)}>
                            Xóa
                        </button>
                    </li>
                ))}
            </ul>

            <p>{remaining} việc chưa hoàn thành</p>
        </>
    );
};

export default TodoApp;