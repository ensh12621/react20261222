import { useState } from "react";

export default function App9() {
    let [list, setList] = useState(["자바", "오라클", "HTML"]);

    // function test() {
    //     let newList = list.filter(item => item != "HTML");
    //     // setList(newList);
    //     console.log(newList);

    // }

    //test();

    const handleRemove = item => {
        if(!confirm("삭제하시겠습니까?")){
            return;
        }
        setList(list.filter(it => it != item));
    };


    function updateSubject(subject){
        setList(list.map(item => (
            item == "오라클"? subject : item
        )));
    }

    return (
        <>
            <h2>과목 목록</h2>
            <ul>
                {list.length > 0 && list.map((item, idx) => (
                    <li key={idx}>
                        {item}
                        <button onClick={() => handleRemove(item)}>삭제</button>
                    </li>
                ))}
            </ul>
            <button onClick={() => updateSubject("MySql")}>수정</button>
            <hr />
        </>
    );
}