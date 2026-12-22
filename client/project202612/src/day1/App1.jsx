
function Header() {
    return (
        <>
            <h1>
                <a href="#" onClick={e => {
                    e.preventDefault();
                    alert('헤더')
                    console.log(e);

                }}>
                    헤더 !!!
                </a>
            </h1>

        </>

    );
}

function Content(props){
    const {text} = props;
    console.log(props);
    return (
        <>
            <div>
                <a href="/" onClick={e => {
                    e.preventDefault();
                    props.onAlert();
                }}>
                    <h1>{text}</h1>
                </a>

            </div>
        </>
    );
}

function Footer({footerTxt, onTest, str}){
    return (
        <>
            <h1>
                <a 
                    href="/" 
                    onClick={e => {
                        e.preventDefault();
                        onTest(str);
                    }}>
                    {footerTxt}
                </a>
            </h1>
        </>
    );
}

function SubContent(props){
    return (
        <>
            <div>
                {props.contents}
                
                <button 
                    onClick={() => {
                        props.onText(props.contents);                        
                    }}>
                    클릭!
                </button>
            </div>
        </>
    );
}


function App() {
    let str = "Hello React";

    function test(){
        alert("컨텐츠2");
    }

    return (
        <>
            <Header />
            <Content text="컨텐츠1 ~~!!" 
                onAlert={() => {
                    alert("컨텐츠1");
                }}
            > 
            </Content>
            <Content text="컨텐츠2 ~~!!"
                onAlert={test}>
            </Content>

            <hr />
            <SubContent 
                contents="리액트 재밌다~~~~~~"
                onText={(txt) => {
                    alert(txt + '\nㅋㅋㅋㅋㅋㅋㅋㅋ');
                }}
            />
            
            <SubContent 
                contents="진짜 재밌다~~~~~~"
                onText={() => {
                    alert("ㅎㅎㅎㅎㅎㅎㅎ");
                }}
            />

            <hr />




            <div>
                {str}
            </div>
 
            <Footer footerTxt="로아하고싶다" onTest={(txt) => alert(txt)} str={"로아 리뉴얼한데요!"}/>
            <Footer footerTxt="로스트아크!" onTest={(txt) => console.log(txt)} str={"로요일이 다가오는 중"} />

        </>
    );
}

export default App;
