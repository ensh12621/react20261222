export default function SubContent({list, onAlert}){

    const handleClick = (e, name) => {
        e.preventDefault();
        onAlert(name);
    };

    return (
        <>

            <ol>
                {list.length > 0 && list.map((item, idx) => (
                    <li key={idx}>
                        <a href="/" onClick={(e)=>handleClick(e, item.name)}>{item.name}</a>
                    </li>
                ))}
            </ol>
        </>
    );
}