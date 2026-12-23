import { useEffect, useState } from "react";



export default function App4(){

    const [num, setNum] = useState(1);
    const [num2, setNum2] = useState(1);

    useEffect(() => {
        console.log("num1: useEffect 실행!");
    },[num]);

    useEffect(() => {
        console.log("num2: useEffect 실행!");
    },[num2]);



    return (
        <>
            <div>
                {num}
                <button onClick={() => {
                    setNum(num + 1)
                }}>+1</button>
            </div>
            <hr />

             <div>
                {num2}
                <button onClick={() => {
                    setNum2(num2 + 1)
                }}>+1</button>
            </div>

        </>
    );
}