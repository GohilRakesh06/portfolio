import axios from "axios";
import { useEffect, useState } from "react";

const api = axios.create({
  baseURL: "http://BACKEND_PRIVATE_IP/api"
});

function App() {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    api.get("/skills")
      .then(res => setSkills(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>Rakesh Gohil</h1>
      <h2>DevOps & Cloud Engineer</h2>

      <h3>Skills</h3>
      <ul>
        {skills.map(s => (
          <li key={s.id}>{s.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
