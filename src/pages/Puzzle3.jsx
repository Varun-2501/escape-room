import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../Components/Layout";
import Timer from "../Components/Timer";

function Puzzle3(){

  const [answer,setAnswer] = useState("");
  const [time,setTime] = useState(60);
  const navigate = useNavigate();

  const handleSubmit=(e)=>{
    e.preventDefault();

    if(answer.toLowerCase() === "shadow"){
      navigate("/puzzle4");
    }
  }

  return(
    <Layout>

      <Timer 
        time={time}
        setTime={setTime}
        onEnd={()=>navigate("/gameover")}
      />

      <h2>Puzzle 3</h2>

      <p>I follow you everywhere but disappear at night. What am I?</p>

      <form onSubmit={handleSubmit}>
        <input
          value={answer}
          onChange={(e)=>setAnswer(e.target.value)}
        />
        <br/><br/>
        <button>Submit</button>
      </form>

    </Layout>
  )
}

export default Puzzle3;