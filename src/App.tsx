import { useState } from 'react'
import './App.css'
import Storage from './components/Storage'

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

async function removeDB(setState: React.Dispatch<React.SetStateAction<string>>) {
  setState('...')
  const dir = await navigator.storage.getDirectory()
  await dir.removeEntry('db.sqlite')
  setState('DB removed')
}

async function listFiles(setState: React.Dispatch<React.SetStateAction<string>>) {
  setState('...')
  const dir = await navigator.storage.getDirectory()
  // @ts-ignore
  for await (let name of dir.keys()) {
    console.log(name)
  }
  setState('List Files')
}

function App() {
  const [downloadDBState, setDownloadState] = useState('Download DB')
  const [removeDBState, setRemoveDBState] = useState('RemoveDB')
  const [listFilesState, setListFilesState] = useState('List Files')

  return (
    <>
      <Storage />
      <div className="card">
        <button onClick={() => downloadDB(setDownloadState)}>
          {downloadDBState}
        </button>
        <button onClick={() => removeDB(setRemoveDBState)}>
          {removeDBState}
        </button>
        <button onClick={() => listFiles(setListFilesState)}>
          {listFilesState}
        </button>
      </div>
    </>
  )
}

export default App
