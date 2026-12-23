import { useRef, useState } from "react";

export default function App(){

    let letNum = 1;
    let [stateNum, setNum] = useState(1);
    let refNum = useRef(1);

    let refId = useRef("");
    let [id, setId] = useState("");

    return (
        <>
            <div>
                일반변수: {letNum}
            </div>
            
            <div>
                useState: {stateNum}
            </div>

            <div>
                useRef: {refNum.current}
            </div>
            <hr />
            <button 
                onClick={() => {
                    letNum += 1;
                    console.log(letNum);
                }}>
                    일반변수 + 1
            </button>
            
            <button 
                onClick={() => {
                    setNum(stateNum + 1);
                }}>
                    useState + 1
            </button>
            
            <button 
                onClick={() => {
                    refNum.current++;
                }}>
                    useRef + 1
            </button>
            
            <hr />
            <input type="text" ref={refId} />
            <button onClick={() => {
                    console.log(refId.current.value);
                }}>
                클릭
            </button>
            
            <hr />

            <input 
                value={id} 
                type="text" 
                onChange={e => {
                    setId(e.target.value);
                }} />
            <button onClick={() => {
                    console.log(id);
                }}>
                클릭
            </button>

        </>
    );
}