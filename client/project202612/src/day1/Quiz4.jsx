import { useRef, useState } from "react";

export default function Quiz4(){

    const [newName, setNewName] = useState("");
    const [newAge, setNewAge] = useState("");

    const [data, setData] = useState([
        {id: 1, name:"홍길동", age:20},
        {id: 2, name:"김철수", age:23},
        {id: 3, name:"박영희", age:25},
    ]);

    const idSequence = useRef(data.length);

    const handleAdd = () => {
        if(!newName || !newAge){
            return;
        }

        idSequence.current += 1;

        setData([...data,{
            id: idSequence.current,
            name:newName,
            age:parseInt(newAge)
        }]);

        setNewAge("");
        setNewName("");
    };

    const removeItem = id => {
        const filteredList = data.filter(item => item.id != id);
        setData(filteredList);
    };

    const addAge = id => {

        const newData = data.filter(item => item.id == id)[0];
        newData.age = newData.age + 1;

        const originData = data.filter(item => item.id != id);
        originData.push(newData);

        originData.sort((a, b) => a.id - b.id);

        setData(originData);
    };

    return (
        <>
            <h1>학생 관리 프로그램</h1>
            <input type="text" value={newName} placeholder="이름" onChange={e => setNewName(e.target.value)} />
            <input type="text" value={newAge} placeholder="나이" onChange={e => setNewAge(e.target.value)} />
            <button onClick={handleAdd}>추가</button>
            <hr />

            <table border={1} cellPadding={5} cellSpacing={0}>
                <thead>
                    <tr>
                        <th>번호</th>
                        <th>이름</th>
                        <th>나이</th>
                        <th>관리</th>
                    </tr>
                </thead>
                <tbody>
                    {data.length > 0 && data.map(item => (
                        <tr key={item.id}>
                            <td>
                                {item.id}
                            </td>
                            <td>
                                {item.name}
                            </td>
                            <td>
                                {item.age}
                            </td>
                            <td>
                                <button onClick={(e)=>addAge(item.id)}>나이+1</button>
                                <button onClick={(e)=>removeItem(item.id) }>삭제</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <p>
                전체 학생 수 : {data.length}명
            </p>
        </>
    );
}