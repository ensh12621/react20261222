import { useState } from "react";
import useCounter from "./hooks/useCounter";



function CountUp() {
    let [count, setCount] = useState(1);

    function increase() {
        setCount(prev => prev + 1);
    }

    function decrease() {
        setCount(prev => prev - 1);
    }

    return <>
        <h3>Count: {count}</h3>
        <div>
            <button onClick={increase}>증가</button>
            <button onClick={decrease}>감소</button>
        </div>
    </>
}

export default function CustomHook() {
    let { count, increase, decrease } = useCounter();
    return (
        <>
            <CountUp />
            <hr />
            <h3>Count: {count}</h3>
            <div>
                <button onClick={increase}>증가</button>
                <button onClick={decrease}>감소</button>
            </div>
        </>
    );
}