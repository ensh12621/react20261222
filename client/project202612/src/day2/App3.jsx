import { useRef, useState } from "react";

export default function App(){

    let [list, setList] = useState(["자바", "오라클", "리액트"]);
    const newItemRef = useRef(null);
    const [newItem, setNewItem] = useState("");

    return (
        <>
            <ul>
                {list.map((item, idx) => (
                    <li key={idx}>
                        {item}
                    </li>
                ))}
            
            </ul>

            {/* useRef */}
            <input type="text" ref={newItemRef} placeholder="useRef" />

            {/* target.value */}
            <input type="text" value={newItem} onChange={e => setNewItem(e.target.value)} placeholder="e.target.value" />

            <button 
                onClick={() => {
                    setList(prev => [...prev, "플러터"]);
                }}>
                    추가
            </button>

            <button onClick={() => {
                setList( prev => [...prev, newItemRef.current.value]);
            }}>
                useRef로 추가
            </button>
            <button onClick={() => {
                setList(prev => [...prev, newItem]);
            }}>
                e.target.value로 추가
            </button>
        </>
    );
}