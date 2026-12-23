import { useState } from "react";

export default function App11(){

    let [user, setUser] = useState({
        id: "hong",
        name: "홍길동",
        age: 30,
    });

    const handleUserId = str => {
        setUser({...user, id: str});
    };

    const handleUserName = str => {
        setUser({...user, name: str});
    };

    const handleUserAge = str => {
        setUser({...user, age: str});
    };

    function userChange(e){
        let name = e.target.name;
        setUser({
            ...user,
            [name]: e.target.value
        });
    }

    return (
        <>
            <div>
                아이디: {user.id}
            </div>
            
            <div>
                이름: {user.name}
            </div>

            <div>
                나이: {user.age}
            </div>
            <hr />
            
            <div>
                아이디: <input type="text" value={user.id} name="id" onChange={userChange}/>
            </div>

            <div>
                이름: <input type="text" value={user.name} name="name" onChange={userChange} />
            </div>
            <div>
                나이: <input type="text" value={user.age} name="age" onChange={userChange} />
            </div>

            <hr />

            {/* <button
                onClick={() => {
                    user.age = 31;
                    setUser({...user, age: 31});
                }}>
                수정
            </button> */}
        </>
    );
}