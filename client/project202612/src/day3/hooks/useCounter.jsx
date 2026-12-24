import { useState } from "react";

// 커스텀 훅
export default function useCounter(initialCount = 1) {
    let [count, setCount] = useState(initialCount);

    function increase() {
        setCount(prev => prev + 1);
    }

    function decrease() {
        setCount(prev => prev - 1);
    }

    function reset(){
        setCount(initialCount);
    }

    return { count, increase, decrease, reset };
    

}