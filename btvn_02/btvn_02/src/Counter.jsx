import { useState } from 'react';

export default function Counter({ step = 1 }) {
    const [count, setCount] = useState(0);

    const getColor = () => {
        if (count < 0) return 'red';
        if (count > 0) return 'green';
        return 'black'
    }

    return (
        <>
            <h2 style={{ color: getColor() }}>{count}</h2>

            <button onClick={() => setCount(count + step)}>
                Tăng
            </button>

            <button onClick={() => setCount(count - step)} disabled={count === 0}>
                Giảm
            </button>
        </>
    )
}
