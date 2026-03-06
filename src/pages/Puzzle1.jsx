import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../Components/Layout";
import Timer from "../Components/Timer";

function Puzzle1(){

  const [answer,setAnswer] = useState("");
  const [time,setTime] = useState(60);

  const navigate = useNavigate();

  const handleSubmit=(e)=>{
    e.preventDefault();

    if(answer.toLowerCase() === "echo"){
      navigate("/puzzle2");
    }
  };

  return(
    <Layout>

      <Timer 
        time={time}
        setTime={setTime}
        onEnd={()=>navigate("/gameover")}
      />

      <h2>Puzzle 1</h2>

      <p>I speak without a mouth and hear without ears. What am I?</p>

      <form onSubmit={handleSubmit}>
        <input
          value={answer}
          onChange={(e)=>setAnswer(e.target.value)}
        />
        <br/><br/>
        <button>Submit</button>
      </form>

    </Layout>
  );
}

export default Puzzle1;