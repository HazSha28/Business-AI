import { useEffect } from "react";
import axios from "axios";

function App() {
  useEffect(() => {
    // This runs once when the component mounts
    axios.get(`${import.meta.env.VITE_API_URL}/`)
      .then(res => {
        console.log("Backend response:", res.data);
      })
      .catch(err => {
        console.error("Error fetching backend:", err);
      });
  }, []);

  return (
    <div>
      <h1>AI Business App</h1>
      <p>Check the console to see backend response.</p>
    </div>
  );
}

export default App;
