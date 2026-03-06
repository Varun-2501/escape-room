import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../Components/Layout";
import Timer from "../Components/Timer";

function Puzzle4(){

  const [answer,setAnswer] = useState("");
  const [time,setTime] = useState(60);
  const navigate = useNavigate();

  const handleSubmit=(e)=>{
    e.preventDefault();

    if(answer === "12345"){
      navigate("/success");
    }
  }

  return(
    <Layout>

      <Timer 
        time={time}
        setTime={setTime}
        onEnd={()=>navigate("/gameover")}
      />

      <h2>Final Lock</h2>

      <p>Enter secret code: 12345</p>

      <form onSubmit={handleSubmit}>
        <input
          value={answer}
          onChange={(e)=>setAnswer(e.target.value)}
        />
        <br/><br/>
        <button>Unlock Door</button>
      </form>

    </Layout>
  )
}

export default Puzzle4;