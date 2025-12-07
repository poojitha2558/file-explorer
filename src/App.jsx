import { useState } from 'react'
import explorer from './data/folderdata.jsx'
import './App.css'
import Folder from './components/Folder.jsx'

function App() {
  const [explorerData, setExplorerData] = useState(explorer);

  return (
    <>
     <Folder explorer={explorerData}/>
    </>
  )
}

export default App
