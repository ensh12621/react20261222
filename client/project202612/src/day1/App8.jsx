import { useState } from "react";

export default function App8(){

    let [list, setList] = useState(["자바", "오라클", "HTML"]);
    const [newSubject, setNewSubject] = useState("");

    const handleAdd = () => {
        // setList([...list, "리액트"]);
        setList([...list, newSubject]);
        setNewSubject("");
    };

    return (
        <>
            <h2>과목 목록</h2>
            <ul>
                {list.length > 0 && list.map((item, idx) => (
                    <li key={idx}>
                        {item}
                    </li>
                ))}
            </ul>
            <hr />
            <input type="text" value={newSubject} onChange={e => setNewSubject(e.target.value)} placeholder="과목입력" />
            <button onClick={handleAdd}>추가</button>
        </>
    );
}