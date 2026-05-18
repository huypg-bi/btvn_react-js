import { useEffect, useState } from "react"


export default function NotificationBadge() {
    const [userName, setUserName] = useState("");
    const [count, setCount] = useState(0);

    // Dạng 1: 
    useEffect(() => {
        console.log("re-render");
    });

    // Dạng 2: 
    useEffect(() => {
        console.log("Count đã mount!");
    }, []);

    // Dạng 3a
    useEffect(() => {
        document.title =
            count > 0
                ? `${count} Thông báo mới | App`
                : `App`;
    }, [count]);

    // Dạng 3b
    useEffect(() => {
        console.log(`Username changed to: ${userName}`);
    }, [userName]);

    return (
        <>
            <h2>Notification Badge</h2>

            <p>{count} thông báo</p>

            <button onClick={() => setCount(count + 1)}>
                Add
            </button>

            <button onClick={() => setCount(0)}>
                Reset
            </button>

            <br /><br />

            <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Username"
            />
        </>
    )
}
