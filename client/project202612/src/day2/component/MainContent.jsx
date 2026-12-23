const MainContent = ({text, onFunction}) => {
    return (
        <>
            <a 
                href="/" 
                onClick={(e) => {
                    e.preventDefault();
                    onFunction(text);
                }}>
                {text}
            </a>
        </>
    );
};

export default MainContent;