import { Link } from "react-router-dom";
import Layout from "../Components/Layout";

function Home(){

  return(
    <Layout>

      <h1>Virtual Escape Room</h1>

      <p>Solve all puzzles to escape!</p>

      <Link to="/puzzle1">
        <button>Start Game</button>
      </Link>

    </Layout>
  )
}

export default Home;