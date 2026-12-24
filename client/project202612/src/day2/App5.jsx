export default function App(){

    const addUser = (e) => {
        e.preventDefault();
    };

    return (
        <>
            <form onSubmit={(e) => addUser(e)}>

                <div>
                    아이디(5~10글자) : 
                    <input type="text" required minLength={5} maxLength={10} />
                </div>

                <div>
                    나이(1~120):
                    <input type="number" min={1} max={120} step={2}/>
                </div>

                <div>
                    핸드폰:
                    <input type="text" pattern="^[0-9]{11}$" />
                </div>

                <div>
                    <button>등록</button>
                </div>

            </form>
        </>
    );
}