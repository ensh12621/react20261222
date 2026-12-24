import { useState } from "react";

export default function App6(){

    const [pwd, setPwd] = useState("");
    const [pwd2, setPwd2] = useState("");

    let pwd1Valid = pwd.length >= 6 && pwd.trim() != "";
    let pwd2Valid = pwd == pwd2;

    return (
        <>
            <div>
                아이디
                <input type="text" />
            </div>
            
            <div>
                비밀번호
                <input 
                    type="password" 
                    value={pwd}
                    onChange={e => setPwd(e.target.value)} />
                {pwd != "" && (
                    <div>
                        {pwd1Valid ?
                         <span style={{color :'green'}}>사용가능한 비밀번호입니다.</span>
                         : 
                         <span style={{color: 'red'}}>8글자 이상 입력해주세요</span>}
                    </div>
                )}
            </div>
            
            <div>
                비밀번호 확인
                <input 
                    type="password" 
                    value={pwd2}
                    onChange={e => setPwd2(e.target.value)} />
                {pwd2 != "" && (
                    <div>
                        {pwd2Valid ?
                            <span style={{color:"green"}}>비밀번호가 일치합니다.</span>
                            :
                            <span style={{color:"red"}}>두 비밀번호를 일치시켜주세요.</span>

                        }
                    </div>

                )}
            </div>

            
        </>
    );
}
