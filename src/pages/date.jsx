import { useEffect, useState } from "react";

function DateTime(){
    const [date, setDate] = useState(new Date().getDate());
    const [month,setMonth] = useState(new Date().getMonth() + 1);
    const [year, setYear] = useState(new Date().getFullYear());

    const [hour, setHour] = useState(new Date().getHours());
    const [minute, setMinute] = useState(new Date().getMinutes());
    const [second, setSecond] = useState(new Date().getSeconds());
   function Show(){
        if(month < 10){
            setMonth('0' + month);
        }
    }
    function Time(){
        if(hour < 10){
            setHour('0' + hour);
        }
        if(minute < 10){
            setMinute('0' + minute);
        }
        if(second < 10){
            setSecond('0' + second);
        }
    }
    useEffect(() => {
        Show();
        Time();
    }, [])

    return(
        <div>
            <p>{date}. {month}. {year}</p>

            <p>{hour}:{minute}:{second}</p>
        </div>
        
    )
}

export default DateTime