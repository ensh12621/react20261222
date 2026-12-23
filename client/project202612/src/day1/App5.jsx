import { useRef, useState } from "react";


export default function App5() {

    let num = 1;
    let [stateNum, setNum] = useState(1);
    
    let refNum = useRef(1);
    //console.log(refNum);


    const increaseNum = () => {
        setNum(prev => prev  + 1);
    };


    return (
        <>
            <div>
                let 변수 : {num}
                <br />

                <button onClick={() => {
                    num++;
                    console.log(num);
                }}>
                    let 증가
                </button>

            </div>
            
            <hr />

            <div>
                state 변수 : {stateNum}
                <br />

                <button onClick={() => {
                    
                    setNum(stateNum + 1);
                }}>
                    let 증가
                </button>

                <button onClick={increaseNum}>
                    let 증가2
                </button>

            </div>
            <hr />
            <div>
                refNum : {refNum.current}
                <button
                    onClick={() => {
                        refNum.current += 1;
                        console.log(refNum.current);
                    }}>
                    증가!
                </button>
            </div>
        </>
    );
}