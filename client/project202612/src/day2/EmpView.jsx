import { useEffect } from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EmpView(){
    const {empNo} = useParams();

    const [info, setInfo] = useState({});
    const navigate = useNavigate();
    
    useEffect(() => {
        getUser();
    }, []);

    function getUser(){
        fetch(`http://localhost:3000/emp/${empNo}`)
            .then(res => res.json())
            .then(json => {
                console.log(json);

            })
            .catch(err => console.log(err));

    }

    const handleEdit = () => {
        navigate(`/emp/edit/${empNo}`);
    };

    return (
        <>

           <button onClick={handleEdit}>수정</button> 
        </>
    );
}