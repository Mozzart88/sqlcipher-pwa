import { useEffect, useState } from 'react'

type fileType = {
  name: string
  size: number
  modified: number
  header: string
}

const Content = () => {
  const [files, setFiles] = useState<fileType[]>([])

  useEffect(() => {
    const files = async () => {
      const dir = await navigator.storage.getDirectory()
      const files: fileType[] = []
      // @ts-ignore
      for await (let [name, handle] of dir) {
        try {
          const file = await handle.getFile()
          const header = async () => {
            const file = await handle.getFile()
            const buf = await file.arrayBuffer()
            return new TextDecoder().decode(buf.slice(0, 15))
          }
          files.push({
            name,
            size: file.size as number,
            modified: file.lastModified as number,
            header: (await header())
          })

        } catch { }
      }
      setFiles(files)
    }
    files()
    return () => { }
  }, [files])

  return (
    <>
      {files.map((el, i) => {
        return (
          <tr key={el.name}>
            <td>{el.name}</td>
            <td>{el.size}</td>
            <td>{new Date(el.modified).toTimeString()}</td>
            <td>{el.header}</td>
            <td>
              <button onClick={() => {
                navigator.storage.getDirectory()
                  .then(dir => dir.removeEntry(el.name))
                  .then(() => {
                    setFiles(files.splice(i, 1))
                  })
              }}
              >Delete</button>
            </td>
          </tr>
        )
      })}
    </>
  )
}
const Storage = () => {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Size</th>
          <th>Created</th>
          <th>Header</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <Content />
      </tbody>
    </table>
  )
}

export default Storage
