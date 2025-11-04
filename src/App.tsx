import { useState } from 'react'
import './App.css'

async function downloadDB(setState: React.Dispatch<React.SetStateAction<string>>) {
  setState('...')
  const dir = await navigator.storage.getDirectory()
  const fileHandle = await dir.getFileHandle('db.sqlite')
  const file = await fileHandle.getFile()
  const url = URL.createObjectURL(file)
  const a = document.createElement('a')
  a.href = url
  a.download = 'db.sqlite'
  a.click()
  URL.revokeObjectURL(url)
  setState('DB downloaded')
}

function App() {
  const [downloadDBState, setDownloadState] = useState('Download DB')

  return (
    <>
      <div className="card">
        <button onClick={() => downloadDB(setDownloadState)}>
          {downloadDBState}
        </button>
      </div>
    </>
  )
}

export default App
