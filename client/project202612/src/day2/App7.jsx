import { useState } from "react";

export default function App7(){

    let [subject, setSubject] = useState("");
    let [gender, setGender] = useState("M");
    let [hobbies, setHobbies] = useState([]);

    let register = () => {
        console.log(subject);
        console.log(gender);
        console.log(hobbies);
    };

    const hobbyChange = (e) => {
        if(e.target.checked){
            const {value} = e.target;
        
            setHobbies([...hobbies, value])
        }else{
            setHobbies(hobbies.filter(item => item != e.target.value));
        }
    };

    return (
        <>
            <div>
                <select name="" id="" value={subject} onChange={e => setSubject(e.target.value)}>
                    <option value="">:: 선택 ::</option>
                    <option value="java">자바</option>
                    <option value="oracle">오라클</option>
                    <option value="html">HTML</option>
                </select>
            </div>

            <hr />

            <div>
                취미 :
                <label>
                    <input  
                        type="checkbox" 
                        value="study"
                        checked={hobbies.includes("study")}
                        onChange={hobbyChange}
                        /> 공부
                </label>
                
                <label>
                    <input  
                        type="checkbox" 
                        value="game"
                        checked={hobbies.includes("game")}
                        onChange={hobbyChange}
                        /> 게임
                </label>

                <label>
                    <input  
                        type="checkbox" 
                        value="movie"
                         checked={hobbies.includes("movie")}
                        onChange={hobbyChange}
                        /> 영화감상
                </label>

            </div>

            <div>
                선택한 취미: {hobbies.join(",")}
            </div>


            <hr />

            <div>
                성별
                
                <label>
                    <input 
                        type="radio" 
                        name="gender" 
                        id="" 
                        value="M" 
                        onChange={e => setGender(e.target.value)} 
                        checked={gender === 'M'}/> 
                    남자
                </label>
                <label>
                    <input 
                        type="radio" 
                        name="gender" 
                        id="" 
                        value="F" 
                        onChange={e => setGender(e.target.value)} 
                        checked={gender === 'F'} />
                    여자
                </label>
            </div>

            <hr />

            <div>
                <button onClick={register}>클릭</button>
            </div>
        </>
    );
}