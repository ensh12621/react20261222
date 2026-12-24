// Menu.js
import { Link } from 'react-router-dom';

function Menu() {
    console.log('test')
    return (
        <nav style={{ margin: "30px", fontSize: "40px" }}>
            <ul>
                <li><Link to="/useEffect1">useEffect1.js</Link></li>
                <li><Link to="/emp/list">EMP 리스트 실습</Link></li>
                <li><Link to="/input">Input 검증</Link></li>
                {/* <li><Link to="/state">State.js</Link></li> */}
                <li><Link to="/custom-hook1">커스텀 hook</Link></li>
                <li><Link to="/custom-hook2">커스텀 hook2</Link></li>
                <li><Link to="/custom-hook3">커스텀 hook3</Link></li>
                <li><Link to="/login">로그인</Link></li>
                <li><Link to="/register">Register</Link></li>

            </ul>
        </nav>
    );
}

export default Menu;