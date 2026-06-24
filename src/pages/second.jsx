import { useState } from "react";

function Second() {
    let [name, setName] = useState('');
    let [year, setYear] = useState(0);
    let [result, setResult] = useState("");
   
    function Show() {
        setResult(name + ' is ' + (2026 - year) + ' years old');
    }


    let [x, setX] = useState(0);
    function plus() {
        setX(x + 1);
    }

    function minus() {
        setX(x - 1);
    }

  return (
    <div>
        <input type="text" onChange={(e) => setName(e.target.value)} />
        <input type="text" onChange={(e) => setYear(parseInt(e.target.value) || 0)} />
        <button onClick={Show}>Show</button>
        <p>{result}</p>

        <button onClick={plus}>+</button>
        {x}
        <button onClick={minus}>-</button>
        
    </div>
  )
}

export default Second;