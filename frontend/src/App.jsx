import FaceExpression from "./components/FaceExpression"
import Navbar from "./components/Navbar"
import PlayerControls from "./components/PlayerControls"
import Tracks from "./components/Tracks"
import { useState } from "react"


const App = () => {
      const [songs, setSongs] = useState([
        {
            title: "Sunrise Serande",
            artist: "Ava Carter",
            audio: "test_url"
        },
        {
            title: "Midnight Groove",
            artist: "Alan Walker",
            audio: "test_url_2"
        },
        {
            title: "Electric Pulse",
            artist: "Olivia Hayes",
            audio: "test_url_3"
        },
        {
            title: "Sunrise Serande",
            artist: "Ava Carter",
            audio: "test_url"
        },
        {
            title: "Midnight Groove",
            artist: "Alan Walker",
            audio: "test_url_2"
        },
        {
            title: "Electric Pulse",
            artist: "Olivia Hayes",
            audio: "test_url_3"
        }
    ])

  return (
    <div className="min-h-screen pb-32 font-[NeueMontreal]">
      <Navbar />
      <div className="container mx-auto px-20">
        <FaceExpression setSongs={setSongs} />
        <Tracks songs={songs} />
        <PlayerControls />
      </div>
    </div>
  )
}

export default App