import { useState } from "react";

function Product({name, price}){
    const [qty, setQty] = useState(1);

    const handleIncreaseQty = () => {
        setQty(qty + 1);
    };

    const handleDecreaseQty = () => {
        let newQty = qty - 1;
        if(newQty < 0){
            newQty = 0;
        }
        setQty(newQty);
    };

    return (
        <>
            <h1>{name}</h1>
            <p>
                상품가격:{price.toLocaleString('ko-KR')}원
            </p>
            <p>
                <button onClick={handleDecreaseQty}>-</button>
                {qty}개
                <button onClick={handleIncreaseQty}>+</button>
            </p>
            <p style={{fontSize:"13pt", fontWeight:"bold"}}>
               총 가격: {(price * qty).toLocaleString('ko-KR')}원 
            </p>
            <hr />
        </>
    );
}

export default function App(){
    return (
        <>
            <h1>상품 주문</h1>
            <Product name="무선 키보드" price={30000} />
            <Product name="리액트 책" price={50000} />
        </>
    );
}
