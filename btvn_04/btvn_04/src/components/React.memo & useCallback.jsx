import React, { useCallback, useState } from "react";

function App() {
    const [count, setCount] = useState(0);
    const [text, setText] = useState('');

    const handleDelete = useCallback((id) => {
        console.log('xóa:', id);
    }, []);

    const handleEdit = (id, newName) => {
        console.log('sửa:', id, newName);
    };

    return (
        <div>
            <input value={text} onChange={e => setText(e.target.value)} />
            <button onClick={() => setCount(p => p + 1)}>Count: {count}</button>
            <ProductList onDelete={handleDelete} onEdit={handleEdit} />
        </div>
    );
}

const ProductList = React.memo(function ProductList({ onDelete, onEdit }) {
    console.log('ProductList render');
    const items = ['Áo', 'Quần', 'Giày'];
    return (
        <ul>
            {items.map((item, i) => (
                <li key={i}>
                    {item}
                    <button onClick={() => onDelete(i)}>Xóa</button>
                    <button onClick={() => onEdit(i, item + ' mới')}>Sửa</button>
                </li>
            ))}
        </ul>
    );
});

export default App;

/* 1. Component bị re-render là ProductList 
        - nếu lặp lại thì sẽ bị trùng function handleDelete của App
    2. Code sửa ở trên: 
        + Sử dụng useCallback cho function để ko bị lặp lại
        + Bọc ProductList bằng React.memo để nó ghi nhớ 
    3. React.memo giúp so sánh props cũ 
       useCallback giúp function ko bị lặp lại 
*/