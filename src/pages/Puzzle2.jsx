import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../Components/Layout";
import Timer from "../Components/Timer";

function Puzzle2(){

  const [answer,setAnswer] = useState("");
  const [time,setTime] = useState(60);
  const navigate = useNavigate();

  const handleSubmit=(e)=>{
    e.preventDefault();

    if(answer === "8"){
      navigate("/puzzle3");
    }
  }

  return(
    <Layout>

      <Timer 
        time={time}
        setTime={setTime}
        onEnd={()=>navigate("/gameover")}
      />

      <h2>Puzzle 2</h2>

      <p>2 + 3 × 2 = ?</p>

      <form onSubmit={handleSubmit}>
        <input
          value={answer}
          onChange={(e)=>setAnswer(e.target.value)}
        />
        <br/><br/>
        <button>Unlock</button>
      </form>

    </Layout>
  )
}

export default Puzzle2;