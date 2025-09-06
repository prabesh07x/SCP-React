import Menu from "./Menu"
import './app.css';
import SCP from "./SCP"
import { useState } from "react"
import scpData from "./data/scpData.json"   

function App() {
  const [selectedSCP, setSelectedSCP] = useState(null)

  return (
    <div>
      <h1>SCP React Application</h1>
      <Menu scps={scpData} onSelect={setSelectedSCP} />
      {selectedSCP && <SCP selectedSCP={selectedSCP} />}
    </div>
  )
}

export default App
