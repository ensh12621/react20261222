import { useState } from "react";

export default function App7() {

    const [id, setId] = useState("");
    const [pwd, setPwd] = useState("");

    function handleChange(e, cb){
        cb(e.target.value);
        console.log(id);
        
        // if(e.target.name == "id"){
        //     setId(e.target.value);
        // }else if(e.target.name == "pwd"){
        //     setPwd(e.target.value);
        // }
    }

    return (
        <>
            <div>
                아이디: <input name="id" type="text" value={id} onChange={(e) => handleChange(e, setId)} />
            </div>

            <div>
                비밀번호: <input name="pwd" type="password" onChange={(e) => handleChange(e, setPwd)} />
            </div>
        </>
    );
}