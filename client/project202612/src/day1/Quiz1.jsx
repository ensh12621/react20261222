import "../App.css";

function Table({hList, bList}){
    return <>
        <table>
            <thead>
                <tr>
                    {hList && hList.map(header => (
                        <th key={header}>
                            {header}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {bList && bList.map(body => (
                    <tr key={body.id}>
                        <td>
                            {body.id}
                        </td>
                        <td>
                            {body.name}
                        </td>
                        <td>
                            {body.age}
                        </td>
                        <td>
                            {body.addr}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </>;
}

function App(){

    const headerList = ["아이디", "이름", "나이", "주소"];
    
    // db에서 가져왔다고 가정
    const userList = [
        {id:"hong", name:"홍길동", age: 30, addr:"인천"},
        {id:"kim", name:"김철수", age: 25, addr:"서울"},
        {id:"park", name:"박영희", age: 20, addr:"제주도"},
    ];

    return (
        <Table hList={headerList} bList={userList} />
    );    
}

export default App;