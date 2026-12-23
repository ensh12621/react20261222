import { useRef } from "react";

export default function App6(){

    const idRef = useRef(null);
    const pwdRef = useRef(null);

    const handleLogin = () => {
        // console.log(idRef.current.value);
        if(idRef.current.value == "test" && pwdRef.current.value == "1234"){
            alert("로그인 성공");
        }else{
            alert("로그인 실패");
            idRef.current.value = "";
            pwdRef.current.value = "";

            idRef.current.focus();
        }

    };

    return (
        <>
            <div>
                아이디: <input type="text" ref={idRef} />
            </div>
            
            <div>
                비밀번호: <input type="password" ref={pwdRef} />
            </div>
            {/* 버튼 클릭 시 아이디: test, 비밀번호: 1234면 성공 */}
            <button onClick={handleLogin}>로그인</button>
        </>
    );
}