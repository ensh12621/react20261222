import useInput from "./hooks/useInput";

export default function CustomHook3(){

    const userId = useInput();
    const userName = useInput();

    return (
        <>
            <div>
                아이디 :
                <input type="text" value={userId.value} onChange={userId.handleChange} />
            </div>
            
            <div>
                아이디 :
                <input type="text" value={userName.value} onChange={userName.handleChange} />
            </div>
            <div>
                <button onClick={() => {
                    console.log(userId.value, userName.value);
                }}>클릭</button>

            </div>

        </>
    );
}