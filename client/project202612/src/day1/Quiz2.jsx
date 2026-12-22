import { useState } from "react";

export default function Quiz2(){

    const [num, setNum] = useState(1);

    const increaseNum = () => {
        setNum(num+1);
    };

    const decreaseNum = () => {
        setNum(num -1);
    };

    return (
        <>
            <p>
                {num >=5 ? '큰 수' : '작은 수'}
            </p>
            <hr />
            {num}
            <br />
            <button onClick={increaseNum}>증가</button>
            <button onClick={decreaseNum}>감소</button>
        </>
    );

}