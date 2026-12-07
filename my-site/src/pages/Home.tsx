import { Link } from "react-router-dom";

function Home (){
  return (
    <main>
      <p>Hello, I am</p>
      <h1>Sean Yves Babiano</h1>
      <h2>Third-Year BSIT Student</h2>

      <p>
        I am a passionate IT student diving into software development and web technologies. 
        I love building projects, learning new tools, and solving complex problems.
      </p>

      <Link to = "/projects"> View my Recent Projects </Link>
    </main>
  );
}

export default Home;