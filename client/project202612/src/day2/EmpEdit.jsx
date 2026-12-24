import { useEffect, useState } from "react";
import {useNavigate, useParams} from "react-router-dom";

export default function EmpAdd(){

    const navigate = useNavigate();

    const {empNo} = useParams();
    console.log(empNo);

    const [jobList, setJobList ] = useState([]);
    const [job, setJob] = useState("");
    const [eName, setEname] = useState("");
    const [sal, setSal] = useState("");
    const [deptNo, setDeptNo] = useState("");

    const setters = {
        eName: setEname,
        job: setJob,
        sal : setSal,
        deptNo: setDeptNo
    };


    useEffect(() => {
         fetch(`http://localhost:3000/emp/${empNo}`)
            .then(res => res.json())
            .then(json => {
                console.log(json.info);

                setEname(json.info.ENAME);
                setJob(json.info.JOB);
                setSal(json.info.SAL);
                setDeptNo(json.info.DEPTNO)

            })
            .catch(err => console.log(err));

    }, []);

    function handleChange(e){
        const {value, name} = e.target;
        setters[name](value);

        // if(name == 'empNo'){
        //     setEmpNo(value);
        // }else if(name == 'job'){
        //     setJob(value);
        // }else if(name == 'eName'){
        //     setEname(value)
        // }else if(name == 'sal'){
        //     setSal(value);
        // }else if(name == 'deptNo'){
        //     setDeptNo(value);
        // }
    }

    useEffect(() => {
        fetch(`http://localhost:3000/emp/job-list`)
            .then(res => res.json())
            .then(json => {
                console.log(json);
                setJobList(json.info);
            });

        //fetch(`http://localhost:3000/emp/${empNo}`)
    },[]);

    const empValid = /[0-9]{4}/.test(empNo.trim());

    return (
        <>
            <div>
                사원번호: {empNo}
            </div>
            <div>
                이름 :
                <input type="text" value={eName} name="eName" onChange={handleChange}/>
            </div>
            
            <div>
                직급 :
                <select  id="" value={job} name="job" onChange={handleChange}>
                    <option value="">:: 선택 ::</option>
                    {jobList.length > 0 && jobList.map((job, idx) => (
                        <option value={job.JOB} key={idx}>{job.JOB}</option>
                    ))}
                </select>
            </div>

            <div>
                급여 :
                <input type="text" name="sal" value={sal} onChange={handleChange}/>
            </div>
            <div>
                부서 : 
                <label>
                    <input type="radio" name="deptNo"  value="10" onChange={handleChange} checked={deptNo == 10}/>
                    ACCOUNTING
                </label>
                
                <label>
                    <input type="radio" name="deptNo" value="20" onChange={handleChange} checked={deptNo == 20}/>
                    RESEARCH
                </label>
                <label>
                    <input type="radio" name="deptNo" value="30" onChange={handleChange} checked={deptNo == 30}/>
                    SALES
                </label>
            </div>
            <div>
                <button onClick={() => {
                    console.log(empNo, eName, job, sal, deptNo);
                    let param = {
                        empNo, eName, job, sal, deptNo
                    }
                    fetch(`http://localhost:3000/emp/${empNo}`, {
                        method:"PUT",
                        headers:{
                            "Content-Type":"application/json"
                        },
                        body:JSON.stringify(param)
                    })
                    .then(res => res.json())
                    .then(json => {
                        console.log(json)
                        alert('저장되었습니다');
                        navigate("/emp/list");
                        
                    })
                    .catch(err => console.log(err));
                }}>수정</button>
            </div>

            
        </>
    );
}