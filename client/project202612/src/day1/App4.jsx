import { useState } from "react";

function Subject(props){
    return <>
        <h2>{props.subject}</h2>
    </>;
}

export default function App4(){

    let [toggle, setToggle] = useState(true);

    const handleToggle = () => {
        setToggle(!toggle);
    };

    return (
        <>
            <hr />
            <>
                {toggle ? <Subject subject="자바"/> : <Subject subject="React"/>}
                
            </>
            <hr />
            <div>
                <button onClick={handleToggle}>클릭</button>        
            </div>
            <hr />
            <div>
                <div style={{color:toggle? "blue" : "orange", fontWeight:"bold"}}>{toggle ? "자바" : "리액트"}</div>
            </div>
        </>
    );
}