import sqlite3InitModule, { type Sqlite3Static } from '../sqlite-wasm'

const importDB = async (sqlite: Sqlite3Static) => {
  const res = await fetch('/template.sqlite', { cache: 'no-cache' })
  if (!res.ok)
    throw new Error(`Fail to fech template.db: ${res.status} - ${res.statusText}`)
  const data = await res.bytes()
  await sqlite.oo1.OpfsDb.importDb('db.sqlite', data)
}

onmessage = async (_) => {
  try {
    const sqlite3 = await sqlite3InitModule({
      print: postMessage,
      printErr: postMessage
    })

    if (sqlite3.oo1.OpfsDb === undefined)
      throw new Error('Opfs is not supported')
    await importDB(sqlite3)
    const db = new sqlite3.oo1.OpfsDb('db.sqlite', 'ct')
    db.exec(`pragma key = 'Key'`)
    const data = db.selectObjects('select * from test')
    db.close()
    postMessage(data)
  } catch (err) {
    postMessage((err as Error).message)
  }
}

